package dev.phbrb.todo.assistant

import android.os.Build
import androidx.annotation.RequiresApi
import androidx.appfunctions.AppFunctionAppUnknownException
import androidx.appfunctions.AppFunctionDeclaration
import androidx.appfunctions.AppFunctionElementNotFoundException
import androidx.appfunctions.AppFunctionInvalidArgumentException
import androidx.appfunctions.AppFunctionSerializable
import androidx.appfunctions.AppFunctionService
import androidx.appfunctions.AppFunctionServiceEntryPoint
import androidx.appfunctions.AppFunctionStringValueConstraint
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDateTime
import java.time.ZoneId

/**
 * The functions AI assistants can call. The KDoc is what the assistant reads to
 * decide when and how to call them; the logic is in docs/game-assistant.js.
 */
@RequiresApi(Build.VERSION_CODES.BAKLAVA)
@AppFunctionServiceEntryPoint(
    serviceName = "TodoAppFunctionService",
    appFunctionXmlFileName = "todo_app_function_service",
)
abstract class BaseTodoAppFunctionService : AppFunctionService() {

    /**
     * Lists all open tasks with their open subtasks, most relevant first. Call this to find the task the user is talking about, for example when they say what they just did ("I vacuumed the flat"), and compare by meaning, not by exact words.
     *
     * @return The open tasks. Empty if everything is done.
     */
    @AppFunctionDeclaration(isDescribedByKDoc = true)
    suspend fun listOpenTasks(): List<TodoTask> =
        run("listOpenTasks").getJSONArray("tasks").objects().map { it.toTask() }

    /**
     * Suggests what the user could work on next, best suggestion first. It considers deadlines, streaks, importance and difficulty, and leaves out tasks that wait for another task. Use it when the user asks what they could or should do. To match a wish such as "something easy" or "something fun" that no suggestion fits, look through listOpenTasks.
     *
     * @return The suggested tasks, each with the reasons for it.
     */
    @AppFunctionDeclaration(isDescribedByKDoc = true)
    suspend fun suggestTasks(): List<TaskSuggestion> =
        run("suggestTasks").getJSONArray("tasks").objects().map {
            val reasons = it.getJSONArray("reasons")
            TaskSuggestion(
                task = it.getJSONObject("task").toTask(),
                reasons = (0 until reasons.length()).map { i -> reasons.getString(i) },
            )
        }

    /**
     * Completes a task or a subtask and pays out its reward. Call it only when it is clear which one the user means. If several open tasks could fit what the user said, ask the user which one it was before calling this.
     *
     * @param id The id of the task or subtask, from listOpenTasks or suggestTasks. Completing a task also completes its subtasks.
     * @return What was completed, and the reward.
     */
    @AppFunctionDeclaration(isDescribedByKDoc = true)
    suspend fun completeTask(id: Long): CompletedTask {
        val result = run("completeTask", JSONObject().put("id", id))
        return CompletedTask(
            title = result.getString("title"),
            coins = result.getInt("coins"),
            gems = result.getInt("gems"),
            xp = result.getInt("xp"),
            parentCompleted = result.getBoolean("parentCompleted"),
        )
    }

    /**
     * Creates a new task. Only the title is needed; leave out everything the user did not mention instead of asking for it.
     *
     * @param title What to do, in the user's language, at most 80 characters. Example: "Water the plants".
     * @param deadline When the task is due, in the user's local time. For a repeating task it sets the time of day, and for a weekly one also the weekday. Monthly tasks are always due on the first day of the month.
     * @param difficulty How much effort the task is: "too_easy", "easy", "medium" or "hard". Default: "easy".
     * @param importance From 0 (unimportant) to 10 (very important). Default: 3.
     * @param repeat How often the task comes back after it was completed: "none", "daily", "weekly" or "monthly". Default: "none".
     * @param group The name of an existing group to put the task in. Leave it out unless the user names a group.
     * @param fun True for something the user does for fun rather than as a duty. Fun tasks have no deadline and do not repeat.
     * @return The created task.
     */
    @AppFunctionDeclaration(isDescribedByKDoc = true)
    suspend fun createTask(
        title: String,
        deadline: LocalDateTime? = null,
        @AppFunctionStringValueConstraint(enumValues = ["too_easy", "easy", "medium", "hard"])
        difficulty: String? = null,
        importance: Int? = null,
        @AppFunctionStringValueConstraint(enumValues = ["none", "daily", "weekly", "monthly"])
        repeat: String? = null,
        group: String? = null,
        `fun`: Boolean? = null,
    ): TodoTask {
        // JSONObject leaves out keys whose value is null.
        val args = JSONObject()
            .put("title", title)
            .put("deadline", deadline?.atZone(ZoneId.systemDefault())?.toInstant()?.toEpochMilli())
            .put("difficulty", difficulty)
            .put("importance", importance)
            .put("repeat", repeat)
            .put("group", group)
            .put("fun", `fun`)
        return run("createTask", args).toTask()
    }

    private suspend fun run(name: String, args: JSONObject = JSONObject()): JSONObject {
        val result = try {
            AssistantRunner.run(applicationContext, name, args)
        } catch (e: AssistantRunner.UnavailableException) {
            throw AppFunctionAppUnknownException(e.message)
        }
        if (!result.has("error")) return result
        val message = result.getString("message")
        throw when (result.getString("error")) {
            "not_found" -> AppFunctionElementNotFoundException(message)
            else -> AppFunctionInvalidArgumentException(message)
        }
    }
}

private fun JSONArray.objects(): List<JSONObject> = (0 until length()).map { getJSONObject(it) }

private fun JSONObject.stringOrNull(key: String): String? = if (isNull(key)) null else getString(key)

private fun JSONObject.toTask() = TodoTask(
    id = getLong("id"),
    title = getString("title"),
    group = stringOrNull("group"),
    difficulty = stringOrNull("difficulty"),
    importance = getInt("importance"),
    isFun = getBoolean("fun"),
    repeat = getString("repeat"),
    deadline = if (isNull("deadline")) null else {
        LocalDateTime.ofInstant(Instant.ofEpochMilli(getLong("deadline")), ZoneId.systemDefault())
    },
    blockedBy = stringOrNull("blockedBy"),
    subtasks = getJSONArray("subtasks").objects().map { TodoSubtask(it.getLong("id"), it.getString("title")) },
)

/** An open task. */
@AppFunctionSerializable(isDescribedByKDoc = true)
data class TodoTask(
    /** The id to complete the task with. Do not read it out to the user. */
    val id: Long,
    /** What the user has to do. */
    val title: String,
    /** The name of the group the task belongs to, if any. */
    val group: String?,
    /** The effort: "too_easy", "easy", "medium" or "hard". */
    val difficulty: String?,
    /** From 0 (unimportant) to 10 (very important). */
    val importance: Int,
    /** Whether the user does this for fun rather than as a duty. */
    val isFun: Boolean,
    /** How often the task comes back: "none", "daily", "weekly", "monthly", "custom" or "manual" (when the user enables it again). */
    val repeat: String,
    /** When the task is due, in the user's local time. */
    val deadline: LocalDateTime?,
    /** The title of the task that has to be completed before this one, if any. */
    val blockedBy: String?,
    /** The steps of the task that are still open. */
    val subtasks: List<TodoSubtask>,
)

/** An open step of a task. */
@AppFunctionSerializable(isDescribedByKDoc = true)
data class TodoSubtask(
    /** The id to complete the subtask with. Do not read it out to the user. */
    val id: Long,
    /** What the user has to do. */
    val title: String,
)

/** A task the user could work on next. */
@AppFunctionSerializable(isDescribedByKDoc = true)
data class TaskSuggestion(
    /** The suggested task. */
    val task: TodoTask,
    /** Why it is suggested, for example "Deadline urgency". Can be empty. */
    val reasons: List<String>,
)

/** A task or subtask that was completed. */
@AppFunctionSerializable(isDescribedByKDoc = true)
data class CompletedTask(
    /** The title of the completed task or subtask. */
    val title: String,
    /** The coins earned. */
    val coins: Int,
    /** The gems earned. */
    val gems: Int,
    /** The experience points earned. */
    val xp: Int,
    /** True if this was the last open subtask, so that its task is completed as well. */
    val parentCompleted: Boolean,
)
