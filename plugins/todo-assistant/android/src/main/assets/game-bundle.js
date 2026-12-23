var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var GameBundle = (function () {
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = function (target, all) {
        for (var name in all)
            __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = function (to, from, except, desc) {
        var e_1, _a;
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop_1 = function (key) {
                if (!__hasOwnProp.call(to, key) && key !== except)
                    __defProp(to, key, { get: function () { return from[key]; }, enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
            };
            try {
                for (var _b = __values(__getOwnPropNames(from)), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var key = _c.value;
                    _loop_1(key);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_1) throw e_1.error; }
            }
        }
        return to;
    };
    var __toCommonJS = function (mod) { return __copyProps(__defProp({}, "__esModule", { value: true }), mod); };
    // docs/game.js
    var game_exports = {};
    __export(game_exports, {
        ACHIEVEMENTS: function () { return ACHIEVEMENTS; },
        BACKUP_REMINDER_MS: function () { return BACKUP_REMINDER_MS; },
        BACKUP_TASK_TITLE: function () { return BACKUP_TASK_TITLE; },
        BONUS_TASK_COINS: function () { return BONUS_TASK_COINS; },
        BONUS_TASK_GEMS: function () { return BONUS_TASK_GEMS; },
        BONUS_TASK_RATE: function () { return BONUS_TASK_RATE; },
        BOOST_CHANCE_PER_COMPLETION: function () { return BOOST_CHANCE_PER_COMPLETION; },
        BOOST_COOLDOWN_MS: function () { return BOOST_COOLDOWN_MS; },
        BOOST_DURATION_MS: function () { return BOOST_DURATION_MS; },
        BOOST_MULT: function () { return BOOST_MULT; },
        CHEST_COINS: function () { return CHEST_COINS; },
        CHEST_GEMS: function () { return CHEST_GEMS; },
        CHEST_ITEM_ID: function () { return CHEST_ITEM_ID; },
        CHEST_OPEN_MS: function () { return CHEST_OPEN_MS; },
        CHEST_PURCHASE_OPEN_MS: function () { return CHEST_PURCHASE_OPEN_MS; },
        CHEST_XP: function () { return CHEST_XP; },
        COIN_REWARD: function () { return COIN_REWARD; },
        CONFETTI_COUNT: function () { return CONFETTI_COUNT; },
        CUSTOM_REPEAT_DEFAULT_MS: function () { return CUSTOM_REPEAT_DEFAULT_MS; },
        DAILY_GOALS: function () { return DAILY_GOALS; },
        DIFFICULTY_ORDER: function () { return DIFFICULTY_ORDER; },
        DIFFICULTY_SUGGESTION_STREAK: function () { return DIFFICULTY_SUGGESTION_STREAK; },
        EDIT_UPDATERS: function () { return EDIT_UPDATERS; },
        FIRST_TASK_COINS_MULT: function () { return FIRST_TASK_COINS_MULT; },
        FIRST_TASK_GEM_CHANCE: function () { return FIRST_TASK_GEM_CHANCE; },
        FUN_TASK_COINS: function () { return FUN_TASK_COINS; },
        FUN_TASK_XP: function () { return FUN_TASK_XP; },
        GEM_BONUS_AMOUNT: function () { return GEM_BONUS_AMOUNT; },
        GEM_CHANCE: function () { return GEM_CHANCE; },
        GOAL_REWARD: function () { return GOAL_REWARD; },
        Game: function () { return Game; },
        HIGHLIGHT_COUNT: function () { return HIGHLIGHT_COUNT; },
        ICE_AGE_OPTIONS: function () { return ICE_AGE_OPTIONS; },
        IMPORTANCE_COLORS: function () { return IMPORTANCE_COLORS; },
        MORNING_END_HOUR: function () { return MORNING_END_HOUR; },
        MULTIPLIER_MAX: function () { return MULTIPLIER_MAX; },
        MULTIPLIER_MIN: function () { return MULTIPLIER_MIN; },
        NIGHT_START_HOUR: function () { return NIGHT_START_HOUR; },
        NOTIFY_GRACE_MS: function () { return NOTIFY_GRACE_MS; },
        PLACEMENT_VERSION: function () { return PLACEMENT_VERSION; },
        RATE_PROMPT_TIMEOUT: function () { return RATE_PROMPT_TIMEOUT; },
        RATING_BONUS_RATE: function () { return RATING_BONUS_RATE; },
        REMINDER_HOUR: function () { return REMINDER_HOUR; },
        REPEAT_VALUES: function () { return REPEAT_VALUES; },
        SCHEMA_VERSION: function () { return SCHEMA_VERSION; },
        SHOP_ITEMS: function () { return SHOP_ITEMS; },
        STORAGE_KEY: function () { return STORAGE_KEY; },
        STREAK_BONUS_MAX: function () { return STREAK_BONUS_MAX; },
        STREAK_BONUS_PER_DAY: function () { return STREAK_BONUS_PER_DAY; },
        STREAK_BONUS_START_DAY: function () { return STREAK_BONUS_START_DAY; },
        STREAK_FREEZE_GEM_COST: function () { return STREAK_FREEZE_GEM_COST; },
        TIME_BONUS_COINS: function () { return TIME_BONUS_COINS; },
        VERSION: function () { return VERSION; },
        WEEKDAY_LABELS: function () { return WEEKDAY_LABELS; },
        WEEKLY_GOALS: function () { return WEEKLY_GOALS; },
        WEEKLY_GOAL_REWARD: function () { return WEEKLY_GOAL_REWARD; },
        XP_BASE_LEVEL: function () { return XP_BASE_LEVEL; },
        XP_REWARD: function () { return XP_REWARD; },
        achievementById: function () { return achievementById; },
        achievementIsUnlocked: function () { return achievementIsUnlocked; },
        achievementProgressFromCompletion: function () { return achievementProgressFromCompletion; },
        addSubtask: function () { return addSubtask; },
        addTask: function () { return addTask; },
        announceAchievements: function () { return announceAchievements; },
        announceLevelUp: function () { return announceLevelUp; },
        applyFirstTaskBonus: function () { return applyFirstTaskBonus; },
        applyTimeBonus: function () { return applyTimeBonus; },
        awardRatingBonus: function () { return awardRatingBonus; },
        awardSubtask: function () { return awardSubtask; },
        baseReward: function () { return baseReward; },
        buildRewardMessage: function () { return buildRewardMessage; },
        buyIceAge: function () { return buyIceAge; },
        buyStreakFreeze: function () { return buyStreakFreeze; },
        chainHead: function () { return chainHead; },
        chainIn: function () { return chainIn; },
        chainPredecessor: function () { return chainPredecessor; },
        chainPredecessorIn: function () { return chainPredecessorIn; },
        chainSatisfiedIn: function () { return chainSatisfiedIn; },
        chainSatisfiesDependency: function () { return chainSatisfiesDependency; },
        chainSubtask: function () { return chainSubtask; },
        chainTask: function () { return chainTask; },
        chainWouldCycleIn: function () { return chainWouldCycleIn; },
        checkNotifications: function () { return checkNotifications; },
        checkRecurringTasks: function () { return checkRecurringTasks; },
        chestReady: function () { return chestReady; },
        clampWeekdays: function () { return clampWeekdays; },
        clawBackMilestone: function () { return clawBackMilestone; },
        clawBackReward: function () { return clawBackReward; },
        completeFunTask: function () { return completeFunTask; },
        completeTask: function () { return completeTask; },
        computeReward: function () { return computeReward; },
        createGroup: function () { return createGroup; },
        dayKey: function () { return dayKey; },
        daysInMonth: function () { return daysInMonth; },
        defaultAchievementStats: function () { return defaultAchievementStats; },
        defaultPlaceItem: function () { return defaultPlaceItem; },
        defaultState: function () { return defaultState; },
        deleteGroup: function () { return deleteGroup; },
        deleteSubtask: function () { return deleteSubtask; },
        deleteTask: function () { return deleteTask; },
        deriveDifficulty: function () { return deriveDifficulty; },
        earnChest: function () { return earnChest; },
        editSubtask: function () { return editSubtask; },
        editTask: function () { return editTask; },
        emitPromptDifficultyRating: function () { return emitPromptDifficultyRating; },
        emitRender: function () { return emitRender; },
        emitToast: function () { return emitToast; },
        enableTask: function () { return enableTask; },
        enabledAtMs: function () { return enabledAtMs; },
        ensureBackupReminder: function () { return ensureBackupReminder; },
        exportState: function () { return exportState; },
        firstTaskTier: function () { return firstTaskTier; },
        fiveMinKey: function () { return fiveMinKey; },
        grantMilestone: function () { return grantMilestone; },
        grantMilestones: function () { return grantMilestones; },
        grantXpAndCoins: function () { return grantXpAndCoins; },
        hasActiveDeadline: function () { return hasActiveDeadline; },
        highlightRating: function () { return highlightRating; },
        highlightRatingBreakdown: function () { return highlightRatingBreakdown; },
        highlightTasks: function () { return highlightTasks; },
        ignoreWindow: function () { return ignoreWindow; },
        importState: function () { return importState; },
        importanceColor: function () { return importanceColor; },
        isBoostActive: function () { return isBoostActive; },
        isIgnored: function () { return isIgnored; },
        isNotificationRelevant: function () { return isNotificationRelevant; },
        isRecord: function () { return isRecord; },
        isoWeek: function () { return isoWeek; },
        isoWeekKey: function () { return isoWeekKey; },
        itemIsOwned: function () { return itemIsOwned; },
        itemIsUnlockable: function () { return itemIsUnlockable; },
        itemPlacement: function () { return itemPlacement; },
        levelFromXp: function () { return levelFromXp; },
        levelStartXp: function () { return levelStartXp; },
        loadState: function () { return loadState; },
        maybeAutoWeekReview: function () { return maybeAutoWeekReview; },
        maybeStartBoost: function () { return maybeStartBoost; },
        maybeSuggestDifficultyReduction: function () { return maybeSuggestDifficultyReduction; },
        migrateAchievements: function () { return migrateAchievements; },
        migratePlacedItems: function () { return migratePlacedItems; },
        migrateState: function () { return migrateState; },
        migrateTask: function () { return migrateTask; },
        moveRoomItem: function () { return moveRoomItem; },
        moveTaskIntoGroup: function () { return moveTaskIntoGroup; },
        nextDeadlineFor: function () { return nextDeadlineFor; },
        nextNotification: function () { return nextNotification; },
        nextOccurrence: function () { return nextOccurrence; },
        nextRuleOccurrence: function () { return nextRuleOccurrence; },
        nextTimeOfDay: function () { return nextTimeOfDay; },
        normalizeNotifyBefore: function () { return normalizeNotifyBefore; },
        normalizePlaced: function () { return normalizePlaced; },
        normalizeRule: function () { return normalizeRule; },
        normalizeSlot: function () { return normalizeSlot; },
        normalizeTimeOfDay: function () { return normalizeTimeOfDay; },
        normalizeWeekdays: function () { return normalizeWeekdays; },
        noteExport: function () { return noteExport; },
        notificationProblem: function () { return notificationProblem; },
        nthWeekdayOfMonth: function () { return nthWeekdayOfMonth; },
        num: function () { return num; },
        openChest: function () { return openChest; },
        ownedItemIds: function () { return ownedItemIds; },
        prevRepeatKey: function () { return prevRepeatKey; },
        purchaseItem: function () { return purchaseItem; },
        purgeOldCompletedTasks: function () { return purgeOldCompletedTasks; },
        randomMultiplier: function () { return randomMultiplier; },
        reachedGoalCount: function () { return reachedGoalCount; },
        reachedWeeklyGoalCount: function () { return reachedWeeklyGoalCount; },
        removeTaskFromGroup: function () { return removeTaskFromGroup; },
        repeatKey: function () { return repeatKey; },
        resetState: function () { return resetState; },
        rolloverCheckpoints: function () { return rolloverCheckpoints; },
        saveState: function () { return saveState; },
        setAutoRemoveCompletedDays: function () { return setAutoRemoveCompletedDays; },
        setDayStartHour: function () { return setDayStartHour; },
        setRoomEnabled: function () { return setRoomEnabled; },
        setUiSheetHeightVh: function () { return setUiSheetHeightVh; },
        shopItemById: function () { return shopItemById; },
        sortHighlights: function () { return sortHighlights; },
        startTask: function () { return startTask; },
        state: function () { return state; },
        str: function () { return str; },
        streakBonus: function () { return streakBonus; },
        streakHasFailed: function () { return streakHasFailed; },
        subtaskChainSatisfies: function () { return subtaskChainSatisfies; },
        subtaskPredecessor: function () { return subtaskPredecessor; },
        subtasksLockedByChain: function () { return subtasksLockedByChain; },
        timeBonusEarned: function () { return timeBonusEarned; },
        timeOfDayMs: function () { return timeOfDayMs; },
        timeOfDayToMs: function () { return timeOfDayToMs; },
        toggleSubtask: function () { return toggleSubtask; },
        totalStreakSum: function () { return totalStreakSum; },
        trackAchievement: function () { return trackAchievement; },
        trackDailyGoal: function () { return trackDailyGoal; },
        ui: function () { return ui; },
        unchainIn: function () { return unchainIn; },
        unchainSubtask: function () { return unchainSubtask; },
        unchainTask: function () { return unchainTask; },
        uncompleteFunTask: function () { return uncompleteFunTask; },
        uncompleteTask: function () { return uncompleteTask; },
        upcomingNotifications: function () { return upcomingNotifications; },
        updateStreak: function () { return updateStreak; },
        weekCompletions: function () { return weekCompletions; },
        xpForLevel: function () { return xpForLevel; }
    });
    // docs/game-constants.js
    var game_constants_exports = {};
    __export(game_constants_exports, {
        ACHIEVEMENTS: function () { return ACHIEVEMENTS; },
        BACKUP_REMINDER_MS: function () { return BACKUP_REMINDER_MS; },
        BACKUP_TASK_TITLE: function () { return BACKUP_TASK_TITLE; },
        BONUS_TASK_COINS: function () { return BONUS_TASK_COINS; },
        BONUS_TASK_GEMS: function () { return BONUS_TASK_GEMS; },
        BONUS_TASK_RATE: function () { return BONUS_TASK_RATE; },
        BOOST_CHANCE_PER_COMPLETION: function () { return BOOST_CHANCE_PER_COMPLETION; },
        BOOST_COOLDOWN_MS: function () { return BOOST_COOLDOWN_MS; },
        BOOST_DURATION_MS: function () { return BOOST_DURATION_MS; },
        BOOST_MULT: function () { return BOOST_MULT; },
        CHEST_COINS: function () { return CHEST_COINS; },
        CHEST_GEMS: function () { return CHEST_GEMS; },
        CHEST_ITEM_ID: function () { return CHEST_ITEM_ID; },
        CHEST_OPEN_MS: function () { return CHEST_OPEN_MS; },
        CHEST_PURCHASE_OPEN_MS: function () { return CHEST_PURCHASE_OPEN_MS; },
        CHEST_XP: function () { return CHEST_XP; },
        COIN_REWARD: function () { return COIN_REWARD; },
        CONFETTI_COUNT: function () { return CONFETTI_COUNT; },
        CUSTOM_REPEAT_DEFAULT_MS: function () { return CUSTOM_REPEAT_DEFAULT_MS; },
        DAILY_GOALS: function () { return DAILY_GOALS; },
        DIFFICULTY_ORDER: function () { return DIFFICULTY_ORDER; },
        DIFFICULTY_SUGGESTION_STREAK: function () { return DIFFICULTY_SUGGESTION_STREAK; },
        FIRST_TASK_COINS_MULT: function () { return FIRST_TASK_COINS_MULT; },
        FIRST_TASK_GEM_CHANCE: function () { return FIRST_TASK_GEM_CHANCE; },
        FUN_TASK_COINS: function () { return FUN_TASK_COINS; },
        FUN_TASK_XP: function () { return FUN_TASK_XP; },
        GEM_BONUS_AMOUNT: function () { return GEM_BONUS_AMOUNT; },
        GEM_CHANCE: function () { return GEM_CHANCE; },
        GOAL_REWARD: function () { return GOAL_REWARD; },
        HIGHLIGHT_COUNT: function () { return HIGHLIGHT_COUNT; },
        ICE_AGE_OPTIONS: function () { return ICE_AGE_OPTIONS; },
        IMPORTANCE_COLORS: function () { return IMPORTANCE_COLORS; },
        MORNING_END_HOUR: function () { return MORNING_END_HOUR; },
        MULTIPLIER_MAX: function () { return MULTIPLIER_MAX; },
        MULTIPLIER_MIN: function () { return MULTIPLIER_MIN; },
        NIGHT_START_HOUR: function () { return NIGHT_START_HOUR; },
        PLACEMENT_VERSION: function () { return PLACEMENT_VERSION; },
        RATE_PROMPT_TIMEOUT: function () { return RATE_PROMPT_TIMEOUT; },
        RATING_BONUS_RATE: function () { return RATING_BONUS_RATE; },
        REMINDER_HOUR: function () { return REMINDER_HOUR; },
        REPEAT_VALUES: function () { return REPEAT_VALUES; },
        SCHEMA_VERSION: function () { return SCHEMA_VERSION; },
        SHOP_ITEMS: function () { return SHOP_ITEMS; },
        STORAGE_KEY: function () { return STORAGE_KEY; },
        STREAK_BONUS_MAX: function () { return STREAK_BONUS_MAX; },
        STREAK_BONUS_PER_DAY: function () { return STREAK_BONUS_PER_DAY; },
        STREAK_BONUS_START_DAY: function () { return STREAK_BONUS_START_DAY; },
        STREAK_FREEZE_GEM_COST: function () { return STREAK_FREEZE_GEM_COST; },
        TIME_BONUS_COINS: function () { return TIME_BONUS_COINS; },
        VERSION: function () { return VERSION; },
        WEEKLY_GOALS: function () { return WEEKLY_GOALS; },
        WEEKLY_GOAL_REWARD: function () { return WEEKLY_GOAL_REWARD; },
        XP_BASE_LEVEL: function () { return XP_BASE_LEVEL; },
        XP_REWARD: function () { return XP_REWARD; },
        importanceColor: function () { return importanceColor; }
    });
    // docs/game-icons.js
    var ICONS = {
        alarm: "\u23F0",
        arcade: "\uD83D\uDD79\uFE0F",
        armchair: "\uD83D\uDCBA",
        arrowRight: "\u2192",
        beach: "\u26F1\uFE0F",
        beanbag: "\uD83E\uDED8",
        bear: "\uD83E\uDDF8",
        bed: "\uD83D\uDECF\uFE0F",
        bell: "\uD83D\uDD14",
        boba: "\uD83E\uDDCB",
        bolt: "\u26A1",
        books: "\uD83D\uDCDA",
        brain: "\uD83E\uDDE0",
        brick: "\uD83E\uDDF1",
        brokenHeart: "\uD83D\uDC94",
        bulb: "\uD83D\uDCA1",
        bunny: "\uD83D\uDC07",
        cactus: "\uD83C\uDF35",
        cake: "\uD83C\uDF70",
        calendar: "\uD83D\uDCC5",
        camera: "\uD83D\uDCF7",
        candle: "\uD83D\uDD6F\uFE0F",
        cart: "\uD83D\uDED2",
        castle: "\uD83C\uDFF0",
        cat: "\uD83D\uDC08",
        chair: "\uD83E\uDE91",
        check: "\u2705",
        checkeredFlag: "\uD83C\uDFC1",
        checkMark: "\u2713",
        chest: "\uD83D\uDCE6",
        clock: "\uD83D\uDD54",
        coat: "\uD83E\uDDE3",
        coffee: "\u2615",
        coin: "\uD83E\uDE99",
        couch: "\uD83D\uDECB\uFE0F",
        crate: "\uD83E\uDEB5",
        cushion: "\uD83D\uDFE6",
        desk: "\uD83D\uDDA5\uFE0F",
        drawer: "\uD83D\uDDC4\uFE0F",
        emDash: "\u2014",
        fan: "\uD83C\uDF00",
        fire: "\uD83D\uDD25",
        fish: "\uD83D\uDC20",
        flag: "\uD83C\uDDF8\uFE0F",
        flashlight: "\uD83D\uDD26",
        floppy: "\uD83D\uDCBE",
        flowers: "\uD83D\uDC90",
        folder: "\uD83D\uDCC2",
        gear: "\u2699\uFE0F",
        gem: "\uD83D\uDC8E",
        gift: "\uD83C\uDF81",
        grin: "\uD83D\uDE04",
        hamster: "\uD83D\uDC39",
        headphones: "\uD83C\uDFA7",
        herb: "\uD83C\uDF3F",
        hourglass: "\u23F3",
        info: "\u2139\uFE0F",
        lantern: "\uD83C\uDFEE",
        laptop: "\uD83D\uDCBB",
        library: "\uD83D\uDCD6",
        link: "\uD83D\uDD17",
        lock: "\uD83D\uDD12",
        menu: "\u2630",
        moon: "\uD83C\uDF19",
        mushroom: "\uD83C\uDF44",
        noEntry: "\uD83D\uDEAB",
        okHand: "\uD83D\uDC4C",
        party: "\uD83C\uDF89",
        paw: "\uD83D\uDC3E",
        pencil: "\u270E",
        pencils: "\u270F\uFE0F",
        pin: "\uD83D\uDCCC",
        plant: "\uD83E\uDEB4",
        play: "\u25B6",
        pouf: "\uD83D\uDFE1",
        radio: "\uD83D\uDCFB",
        repeat: "\uD83D\uDD01",
        resetIn: "\uD83D\uDD04",
        returnArrow: "\u21A9",
        roundrug: "\uD83D\uDD35",
        rug: "\uD83E\uDDF6",
        running: "\uD83C\uDFBD",
        scroll: "\uD83D\uDCDC",
        shelf: "\uD83E\uDE9C",
        slippers: "\uD83E\uDE74",
        smile: "\uD83D\uDE0A",
        snowflake: "\u2744\uFE0F",
        sparkles: "\u2728",
        star: "\u2B50",
        sunrise: "\uD83C\uDF05",
        teapot: "\uD83E\uDED6",
        tent: "\u26FA",
        testTube: "\uD83E\uDDEA",
        timeLimit: "\u23F1\uFE0F",
        times: "\xD7",
        train: "\uD83D\uDE82",
        trash: "\uD83D\uDDD1",
        triDown: "\u25BE",
        triRight: "\u25B8",
        trophy: "\uD83C\uDFC6",
        tv: "\uD83D\uDCFA",
        warning: "\u26A0\uFE0F",
        wave: "\uD83D\uDC4B",
        weary: "\uD83D\uDE2B",
        x: "\u2715"
    };
    // docs/game-constants.js
    var VERSION = "0.97.0";
    var STORAGE_KEY = "todo-mwe-state";
    var IMPORTANCE_COLORS = [
        "#b5b3c3",
        "#b5b3c3",
        "#b5b3c3",
        "#70c4ae",
        "#70c4ae",
        "#70c4ae",
        "#e9a470",
        "#e9a470",
        "#e9a470",
        "#e08e87",
        "#e08e87"
    ];
    function importanceColor(importance) {
        var i = Number.isFinite(importance) ? Math.min(10, Math.max(0, Math.round(importance))) : 3;
        return IMPORTANCE_COLORS[i];
    }
    var REMINDER_HOUR = 20;
    var BACKUP_REMINDER_MS = 30 * 864e5;
    var BACKUP_TASK_TITLE = "create a backup";
    var SCHEMA_VERSION = 5;
    var TIME_BONUS_COINS = { too_easy: 0, easy: 5, medium: 10, hard: 20 };
    var COIN_REWARD = { too_easy: 0, easy: 10, medium: 25, hard: 50 };
    var DAILY_GOALS = [5, 10, 15, 25];
    var GOAL_REWARD = 15;
    var GEM_CHANCE = { medium: 0.25, hard: 0.5 };
    var GEM_BONUS_AMOUNT = 2;
    var MULTIPLIER_MIN = 1;
    var MULTIPLIER_MAX = 1.3;
    var STREAK_BONUS_START_DAY = 3;
    var STREAK_BONUS_PER_DAY = 0.1;
    var STREAK_BONUS_MAX = 1.9;
    var BONUS_TASK_RATE = 0.15;
    var BONUS_TASK_COINS = 10;
    var BONUS_TASK_GEMS = 1;
    var WEEKLY_GOALS = [10, 20, 30, 50];
    var WEEKLY_GOAL_REWARD = 25;
    var FIRST_TASK_COINS_MULT = { day1_2: 1, day3_6: 2.5, day7: 3 };
    var FIRST_TASK_GEM_CHANCE = { day1_2: 0, day3_6: 0.5, day7: 0.5 };
    var RATE_PROMPT_TIMEOUT = 6e3;
    var RATING_BONUS_RATE = 0.1;
    var DIFFICULTY_SUGGESTION_STREAK = 5;
    var XP_REWARD = { too_easy: 10, easy: 50, medium: 120, hard: 250 };
    var CONFETTI_COUNT = { too_easy: 12, easy: 24, medium: 48, hard: 80 };
    var XP_BASE_LEVEL = 100;
    var CHEST_OPEN_MS = 12 * 60 * 60 * 1e3;
    var CHEST_PURCHASE_OPEN_MS = 60 * 1e3;
    var CHEST_COINS = [20, 30, 40];
    var CHEST_GEMS = [1, 2];
    var CHEST_XP = [10, 20];
    var BOOST_MULT = 1.5;
    var BOOST_DURATION_MS = 60 * 60 * 1e3;
    var BOOST_CHANCE_PER_COMPLETION = 0.1;
    var BOOST_COOLDOWN_MS = 2 * 60 * 60 * 1e3;
    var SHOP_ITEMS = [
        { id: "plant", name: "Corner Plant", emoji: ICONS.plant, costCoins: 50, costGems: 0, minLevel: 1 },
        { id: "mug", name: "Coffee Mug", emoji: ICONS.coffee, costCoins: 60, costGems: 0, minLevel: 1 },
        { id: "poster", name: "Done Poster", emoji: ICONS.checkeredFlag, costCoins: 60, costGems: 0, minLevel: 1 },
        { id: "chair", name: "Desk Chair", emoji: ICONS.chair, costCoins: 70, costGems: 0, minLevel: 1 },
        { id: "pedestal", name: "Chest Pedestal", emoji: ICONS.chest, costCoins: 75, costGems: 0, minLevel: 1 },
        { id: "cactus", name: "Cactus", emoji: ICONS.cactus, costCoins: 80, costGems: 0, minLevel: 1 },
        { id: "doormat", name: "Paw Doormat", emoji: ICONS.paw, costCoins: 80, costGems: 0, minLevel: 1 },
        { id: "fern", name: "Leafy Plant", emoji: ICONS.herb, costCoins: 90, costGems: 0, minLevel: 1 },
        { id: "table", name: "Coffee Table", emoji: ICONS.couch, costCoins: 150, costGems: 0, minLevel: 1 },
        { id: "desk", name: "Work Desk", emoji: ICONS.desk, costCoins: 180, costGems: 0, minLevel: 1 },
        { id: "books", name: "Book Stack", emoji: ICONS.books, costCoins: 90, costGems: 0, minLevel: 2 },
        { id: "lamp", name: "Table Lamp", emoji: ICONS.bulb, costCoins: 100, costGems: 0, minLevel: 2 },
        { id: "nightstand", name: "Nightstand", emoji: ICONS.drawer, costCoins: 110, costGems: 0, minLevel: 2 },
        { id: "boba", name: "Boba Plushie", emoji: ICONS.boba, costCoins: 120, costGems: 0, minLevel: 2 },
        { id: "dresser", name: "Drawer Cabinet", emoji: ICONS.drawer, costCoins: 130, costGems: 0, minLevel: 2 },
        { id: "clock", name: "Wall Clock", emoji: ICONS.clock, costCoins: 140, costGems: 0, minLevel: 2 },
        { id: "bed", name: "Cozy Bed", emoji: ICONS.bed, costCoins: 300, costGems: 0, minLevel: 2 },
        { id: "desklamp", name: "Desk Lamp", emoji: ICONS.flashlight, costCoins: 110, costGems: 0, minLevel: 3 },
        { id: "pinboard", name: "Pinboard", emoji: ICONS.pin, costCoins: 120, costGems: 0, minLevel: 3 },
        { id: "rug", name: "Checkered Rug", emoji: ICONS.rug, costCoins: 160, costGems: 0, minLevel: 3 },
        { id: "beanbag", name: "Bean Bag", emoji: ICONS.beanbag, costCoins: 180, costGems: 0, minLevel: 3 },
        { id: "headphones", name: "Headphones", emoji: ICONS.headphones, costCoins: 200, costGems: 0, minLevel: 3 },
        { id: "shelves", name: "Wall Shelves", emoji: ICONS.shelf, costCoins: 220, costGems: 0, minLevel: 3 },
        { id: "laptop", name: "Laptop", emoji: ICONS.laptop, costCoins: 280, costGems: 0, minLevel: 3 },
        { id: "cat", name: "Sleepy Cat", emoji: ICONS.cat, costCoins: 400, costGems: 5, minLevel: 3 },
        { id: "bookcrate", name: "Crate of Books", emoji: ICONS.crate, costCoins: 120, costGems: 0, minLevel: 4 },
        { id: "lantern", name: "Lantern", emoji: ICONS.lantern, costCoins: 150, costGems: 0, minLevel: 4 },
        { id: "roundrug", name: "Round Rug", emoji: ICONS.roundrug, costCoins: 180, costGems: 0, minLevel: 4 },
        { id: "bookcase", name: "Bookcase", emoji: ICONS.library, costCoins: 320, costGems: 0, minLevel: 4 },
        { id: "pencilcup", name: "Pencil Cup", emoji: ICONS.pencils, costCoins: 70, costGems: 0, minLevel: 1 },
        { id: "cushions", name: "Floor Cushions", emoji: ICONS.cushion, costCoins: 90, costGems: 0, minLevel: 4 },
        { id: "gift", name: "Gift Box", emoji: ICONS.gift, costCoins: 90, costGems: 0, minLevel: 2 },
        { id: "flowervase", name: "Flower Vase", emoji: ICONS.flowers, costCoins: 100, costGems: 0, minLevel: 2 },
        { id: "slippers", name: "Bunny Slippers", emoji: ICONS.slippers, costCoins: 110, costGems: 0, minLevel: 3 },
        { id: "teddy", name: "Teddy Bear", emoji: ICONS.bear, costCoins: 140, costGems: 0, minLevel: 3 },
        { id: "cake", name: "Strawberry Cake", emoji: ICONS.cake, costCoins: 130, costGems: 0, minLevel: 4 },
        { id: "photogarland", name: "Photo Garland", emoji: ICONS.camera, costCoins: 160, costGems: 0, minLevel: 4 },
        { id: "mushroomlamp", name: "Mushroom Lamp", emoji: ICONS.mushroom, costCoins: 150, costGems: 0, minLevel: 5 },
        { id: "candles", name: "Candle Tray", emoji: ICONS.candle, costCoins: 150, costGems: 0, minLevel: 5 },
        { id: "pouf", name: "Round Pouf", emoji: ICONS.pouf, costCoins: 150, costGems: 0, minLevel: 5 },
        { id: "teaset", name: "Tea Set", emoji: ICONS.teapot, costCoins: 160, costGems: 0, minLevel: 5 },
        { id: "coatrack", name: "Coat Rack", emoji: ICONS.coat, costCoins: 170, costGems: 0, minLevel: 6 },
        { id: "radio", name: "Retro Radio", emoji: ICONS.radio, costCoins: 190, costGems: 0, minLevel: 6 },
        { id: "floorlamp", name: "Arc Floor Lamp", emoji: ICONS.bulb, costCoins: 220, costGems: 0, minLevel: 6 },
        { id: "armchair", name: "Wing Armchair", emoji: ICONS.armchair, costCoins: 280, costGems: 0, minLevel: 7 },
        { id: "toytrain", name: "Toy Train", emoji: ICONS.train, costCoins: 300, costGems: 0, minLevel: 9 },
        { id: "retrotv", name: "Retro TV", emoji: ICONS.tv, costCoins: 320, costGems: 0, minLevel: 8 },
        { id: "aquarium", name: "Little Aquarium", emoji: ICONS.fish, costCoins: 350, costGems: 0, minLevel: 8 },
        { id: "bunny", name: "Bunny", emoji: ICONS.bunny, costCoins: 400, costGems: 5, minLevel: 8 },
        { id: "readingtent", name: "Reading Tent", emoji: ICONS.tent, costCoins: 380, costGems: 0, minLevel: 9 },
        { id: "arcade", name: "Arcade Machine", emoji: ICONS.arcade, costCoins: 450, costGems: 0, minLevel: 9 },
        { id: "fan", name: "Fan", emoji: ICONS.fan, costCoins: 200, costGems: 0, minLevel: 6 },
        { id: "hamster", name: "Pet Hamster", emoji: ICONS.hamster, costCoins: 420, costGems: 5, minLevel: 8 },
        { id: "fireplace", name: "Fireplace", emoji: ICONS.fire, costCoins: 500, costGems: 0, minLevel: 10 }
    ];
    var CHEST_ITEM_ID = "pedestal";
    var PLACEMENT_VERSION = 2;
    var DIFFICULTY_ORDER = ["too_easy", "easy", "medium", "hard"];
    var REPEAT_VALUES = ["none", "daily", "weekly", "monthly", "custom", "manual"];
    var CUSTOM_REPEAT_DEFAULT_MS = 864e5;
    var FUN_TASK_COINS = 5;
    var FUN_TASK_XP = 5;
    var HIGHLIGHT_COUNT = 6;
    var STREAK_FREEZE_GEM_COST = 2;
    var ICE_AGE_OPTIONS = [
        { hours: 24, gems: 3 },
        { hours: 72, gems: 6 },
        { hours: 168, gems: 10 }
    ];
    var ACHIEVEMENTS = [
        { id: "first_step", name: "First Step", emoji: ICONS.checkeredFlag, hint: "Complete your first task", goal: 1 },
        { id: "task_master", name: "Task Master", emoji: ICONS.scroll, hint: "Complete 25 tasks", goal: 25 },
        { id: "streak_3", name: "On Fire", emoji: ICONS.fire, hint: "Reach a 3-day streak on a task", goal: 3 },
        { id: "early_bird", name: "Early Bird", emoji: ICONS.calendar, hint: "Complete 5 tasks before noon", goal: 5 },
        { id: "night_owl", name: "Night Owl", emoji: ICONS.moon, hint: "Complete 5 tasks after 8 PM", goal: 5 },
        { id: "collector", name: "Collector", emoji: ICONS.castle, hint: "Own 9 room items", goal: 9 },
        { id: "redecorator", name: "Redecorator", emoji: ICONS.brick, hint: "Move or rotate room items 10 times", goal: 10 },
        { id: "fun_lover", name: "Fun Lover", emoji: ICONS.party, hint: "Complete 10 fun tasks", goal: 10 },
        { id: "weekend_warrior", name: "Weekend Warrior", emoji: ICONS.beach, hint: "Complete 5 tasks on weekends", goal: 5 },
        { id: "marathon", name: "Marathon", emoji: ICONS.running, hint: "Complete 100 tasks", goal: 100 },
        { id: "chain_gang", name: "Chain Gang", emoji: ICONS.brick, hint: "Complete 5 chained tasks", goal: 5 },
        { id: "bonus_hunter", name: "Bonus Hunter", emoji: ICONS.star, hint: "Complete 5 bonus tasks", goal: 5 },
        { id: "chests_opened", name: "Treasure Hunter", emoji: ICONS.chest, hint: "Open 5 chests", goal: 5 },
        { id: "goal_getter", name: "Goal Getter", emoji: ICONS.trophy, hint: "Reach 5 daily goals", goal: 5 },
        { id: "big_spender", name: "Big Spender", emoji: ICONS.coin, hint: "Spend 500 coins in the shop", goal: 500 },
        { id: "decorator", name: "Decorator", emoji: ICONS.herb, hint: "Buy your first room item", goal: 1 }
    ];
    var MORNING_END_HOUR = 12;
    var NIGHT_START_HOUR = 20;
    // docs/game-state.js
    var game_state_exports = {};
    __export(game_state_exports, {
        clampWeekdays: function () { return clampWeekdays; },
        defaultAchievementStats: function () { return defaultAchievementStats; },
        defaultState: function () { return defaultState; },
        emitPromptDifficultyRating: function () { return emitPromptDifficultyRating; },
        emitRender: function () { return emitRender; },
        emitToast: function () { return emitToast; },
        exportState: function () { return exportState; },
        importState: function () { return importState; },
        isRecord: function () { return isRecord; },
        itemIsOwned: function () { return itemIsOwned; },
        loadState: function () { return loadState; },
        migrateAchievements: function () { return migrateAchievements; },
        migratePlacedItems: function () { return migratePlacedItems; },
        migrateState: function () { return migrateState; },
        migrateTask: function () { return migrateTask; },
        normalizeNotifyBefore: function () { return normalizeNotifyBefore; },
        normalizePlaced: function () { return normalizePlaced; },
        normalizeWeekdays: function () { return normalizeWeekdays; },
        noteExport: function () { return noteExport; },
        num: function () { return num; },
        ownedItemIds: function () { return ownedItemIds; },
        resetState: function () { return resetState; },
        saveState: function () { return saveState; },
        state: function () { return state; },
        str: function () { return str; },
        totalStreakSum: function () { return totalStreakSum; },
        ui: function () { return ui; }
    });
    // docs/room-layout.js
    var ITEMS = {
        rug: { kind: "rug", size: [4.8, 3.6], spots: [{ x: 3.9, z: 9, r: 1, min: 14 }, { x: 5.6, z: 7.8, r: 0, min: 10 }, { x: 5.5, z: 7.1, r: 0 }] },
        roundrug: { kind: "rug", size: [5, 5], round: true, spots: [{ x: 10.9, z: 4.9, r: 0, min: 14 }, { x: 5.9, z: 4.9, r: 0, min: 10 }, { x: 5.6, z: 4.5, r: 0 }] },
        doormat: { kind: "rug", size: [1.7, 1.2], spots: [{ x: 3, z: 13.2, r: 0, min: 14 }, { x: 2.8, z: 9.3, r: 0, min: 10 }, { x: 2.8, z: 8.3, r: 0 }] },
        desk: {
            kind: "floor",
            size: [4.8, 2.1],
            spots: [{ x: 1.15, z: 4.4, r: 1 }],
            surface: { y: 1.95, size: [4.5, 1.8] }
        },
        bed: {
            kind: "floor",
            size: [3.2, 4.7],
            spots: [{ x: 4.6, z: 2.4, r: 0 }],
            surface: { y: 1.47, size: [2.6, 2.4], center: [0, 0.7] }
        },
        bookcase: {
            kind: "floor",
            size: [2, 1],
            spots: [{ x: 0.6, z: 10.05, r: 1, min: 14 }, { x: 7.95, z: 0.6, r: 0 }],
            surface: { y: 4.15, size: [1.7, 0.7] }
        },
        nightstand: {
            kind: "floor",
            size: [1.4, 1.4],
            spots: [{ x: 7, z: 0.85, r: 0, min: 14 }, { x: 6.95, z: 2.5, r: 0 }],
            surface: { y: 1.2, size: [1.1, 1.1] }
        },
        dresser: {
            kind: "floor",
            size: [1.5, 1.4],
            spots: [{ x: 13.1, z: 9.6, r: 0, min: 14 }, { x: 0.8, z: 7.6, r: 1 }],
            surface: { y: 1.6, size: [1.2, 1.1] }
        },
        table: {
            kind: "floor",
            size: [3.4, 1.7],
            spots: [{ x: 11, z: 4.4, r: 0, min: 14 }, { x: 5.7, z: 7.6, r: 0, min: 10 }, { x: 5.6, z: 6.95, r: 0 }],
            surface: { y: 1.12, size: [3, 1.3] }
        },
        chair: { kind: "floor", size: [1.8, 1.8], spots: [{ x: 3.1, z: 5.6, r: 3 }] },
        beanbag: { kind: "floor", size: [2.2, 2.2], spots: [{ x: 4, z: 8.1, r: 0, min: 14 }, { x: 8.5, z: 5.4, r: 0, min: 10 }, { x: 7.8, z: 5, r: 0 }] },
        plant: { kind: "floor", size: [1.3, 1.3], spots: [{ x: 1.4, z: 1.1, r: 0 }] },
        pedestal: { kind: "floor", size: [1.7, 1.5], spots: [{ x: 8.8, z: 10.3, r: 0, min: 14 }, { x: 8.9, z: 8.9, r: 0, min: 10 }, { x: 8.1, z: 8.2, r: 0 }] },
        bookcrate: { kind: "floor", size: [1.7, 1], spots: [{ x: 8.8, z: 5.9, r: 0, min: 14 }, { x: 5.9, z: 9.4, r: 0, min: 10 }, { x: 5.4, z: 8.45, r: 0 }] },
        fireplace: {
            kind: "floor",
            size: [3, 1.4],
            spots: [{ x: 11.3, z: 0.72, r: 0, min: 14 }, { x: 10.9, z: 0.72, r: 0, min: 13 }, { x: 10.47, z: 0.72, r: 0, min: 12 }, { x: 9.5, z: 0.72, r: 0 }],
            surface: { y: 2.32, size: [1.2, 0.9] }
        },
        armchair: {
            kind: "floor",
            size: [2.4, 2.1],
            spots: [{ x: 7, z: 6.5, r: 1, min: 14 }, { x: 9.7, z: 3.2, r: 0 }],
            surface: { y: 1.05, size: [0.9, 0.7], center: [0, 0.15] }
        },
        floorlamp: { kind: "floor", size: [1.6, 1.2], spots: [{ x: 7.2, z: 4.4, r: 0, min: 14 }, { x: 12, z: 2.5, r: 2, min: 13 }, { x: 11, z: 5.6, r: 0 }] },
        retrotv: { kind: "floor", size: [2, 1.2], spots: [{ x: 0.75, z: 7.9, r: 1, min: 14 }, { x: 11.6, z: 6, r: 0, min: 13 }, { x: 10.8, z: 6, r: 0 }] },
        pouf: {
            kind: "floor",
            size: [1.8, 1.8],
            spots: [{ x: 10.5, z: 7.1, r: 0, min: 14 }, { x: 11.5, z: 8.6, r: 0, min: 13 }, { x: 10.8, z: 8.6, r: 0 }],
            surface: { y: 0.79, size: [1.1, 1.1] }
        },
        readingtent: { kind: "floor", size: [3, 3], spots: [{ x: 1.7, z: 12.45, r: 1, min: 14 }, { x: 3.9, z: 11.4, r: 0, min: 13 }, { x: 3.7, z: 10.4, r: 0 }] },
        arcade: { kind: "floor", size: [1.6, 1.6], spots: [{ x: 8.65, z: 0.85, r: 0, min: 14 }, { x: 0.85, z: 9.5, r: 1 }] },
        fan: { kind: "floor", size: [1.2, 1.2], spots: [{ x: 13.3, z: 0.9, r: 0, min: 14 }, { x: 9.6, z: 4.6, r: 0 }] },
        coatrack: { kind: "floor", size: [1.4, 1.4], spots: [{ x: 4.2, z: 13.2, r: 0, min: 14 }, { x: 0.9, z: 11.3, r: 0, min: 12 }, { x: 0.8, z: 9.3, r: 0 }] },
        laptop: { kind: "small", size: [1.5, 1.1], spots: [{ on: "desk", x: 0, z: 0.1, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        desklamp: { kind: "small", size: [0.7, 0.7], spots: [{ on: "desk", x: 1.4, z: -0.45, r: 0 }, { on: "dresser", x: 0, z: 0, r: 0 }] },
        mug: { kind: "small", size: [0.55, 0.5], spots: [{ on: "desk", x: 1.4, z: 0.45, r: 0 }, { on: "table", x: -1.1, z: -0.1, r: 0 }] },
        headphones: { kind: "small", size: [0.8, 0.8], spots: [{ on: "desk", x: -1.5, z: 0.1, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        lamp: { kind: "small", size: [0.9, 0.9], spots: [{ on: "nightstand", x: 0, z: 0, r: 0 }, { on: "dresser", x: 0, z: 0, r: 0 }] },
        fern: { kind: "small", size: [0.9, 0.9], spots: [{ on: "dresser", x: 0, z: 0, r: 0 }, { x: 0.8, z: 7.4, r: 0 }] },
        cactus: { kind: "small", size: [0.6, 0.6], spots: [{ on: "bookcase", x: 0.6, z: 0, r: 0, min: 14 }, { on: "table", x: 0, z: -0.2, r: 0 }, { on: "desk", x: -1.9, z: -0.5, r: 0 }] },
        books: { kind: "small", size: [0.9, 0.7], spots: [{ on: "pouf", x: 0, z: 0, r: 0, min: 14 }, { on: "table", x: -1, z: 0.1, r: 0 }, { on: "desk", x: 0.4, z: -0.6, r: 0 }] },
        boba: { kind: "small", size: [0.8, 0.8], spots: [{ on: "table", x: 1.3, z: 0, r: 0, min: 14 }, { on: "table", x: 1.1, z: 0, r: 0 }, { on: "bed", x: 0.8, z: 0.9, r: 0 }] },
        lantern: { kind: "small", size: [0.8, 0.8], spots: [{ x: 13.2, z: 5.2, r: 0, min: 14 }, { x: 9.3, z: 7.2, r: 0, min: 10 }, { x: 8.5, z: 6.7, r: 0 }] },
        cat: { kind: "small", size: [1.7, 1.3], spots: [{ on: "bed", x: 0.1, z: 0.4, r: 0 }, { x: 5.5, z: 5, r: 0 }] },
        radio: { kind: "small", size: [1.3, 0.6], spots: [{ on: "bookcase", x: -0.3, z: 0, r: 0, min: 14 }, { on: "bookcase", x: 0, z: 0, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        candles: { kind: "small", size: [1.1, 0.9], spots: [{ on: "fireplace", x: 0, z: 0, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        pencilcup: { kind: "small", size: [0.5, 0.5], spots: [{ on: "desk", x: 2.1, z: -0.55, r: 0 }, { on: "table", x: 0.6, z: -0.3, r: 0 }] },
        flowervase: { kind: "small", size: [0.7, 0.7], spots: [{ on: "desk", x: -1.75, z: -0.6, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        cake: { kind: "small", size: [1, 1], spots: [{ on: "table", x: 0.45, z: 0, r: 0, min: 14 }, { on: "pouf", x: 0, z: 0, r: 0 }, { on: "table", x: 0, z: 0, r: 0 }] },
        teddy: { kind: "small", size: [1.1, 1.1], spots: [{ on: "armchair", x: 0, z: 0.1, r: 0, min: 14 }, { x: 6.2, z: 11.9, r: 0, min: 13 }, { x: 3.6, z: 7.4, r: 0 }] },
        cushions: { kind: "small", size: [1.7, 1.7], spots: [{ x: 3.5, z: 10, r: 0, min: 14 }, { x: 11.8, z: 11.6, r: 0, min: 13 }, { x: 3.6, z: 7.4, r: 0 }] },
        teaset: { kind: "small", size: [1.5, 1], spots: [{ on: "table", x: -0.8, z: 0, r: 0, min: 14 }, { x: 9.9, z: 11.9, r: 0, min: 13 }, { on: "table", x: 0, z: 0, r: 0 }] },
        slippers: { kind: "small", size: [1, 1], spots: [{ x: 6.9, z: 2.6, r: 0, min: 14 }, { x: 6.85, z: 4, r: 0 }] },
        gift: { kind: "small", size: [1.1, 1.1], spots: [{ x: 5.3, z: 10.6, r: 0, min: 14 }, { x: 6.1, z: 10.5, r: 0, min: 13 }, { x: 9.4, z: 9.2, r: 0 }] },
        toytrain: { kind: "small", size: [2.4, 2.4], spots: [{ x: 6.6, z: 12.4, r: 0, min: 14 }, { x: 8, z: 11.4, r: 0, min: 13 }, { x: 4, z: 7.6, r: 0 }] },
        mushroomlamp: { kind: "small", size: [0.95, 0.95], spots: [{ x: 4, z: 11.9, r: 0, min: 14 }, { x: 2, z: 12, r: 0, min: 13 }, { on: "dresser", x: 0, z: 0, r: 0 }] },
        bunny: { kind: "small", size: [1.4, 1.3], spots: [{ x: 10.4, z: 12.6, r: 0, min: 14 }, { x: 10.3, z: 10.2, r: 0, min: 13 }, { x: 4, z: 7.4, r: 0 }] },
        hamster: { kind: "small", size: [2.5, 1.5], spots: [{ x: 12.6, z: 11.4, r: 0, min: 14 }, { x: 9.6, z: 10.4, r: 0 }] },
        aquarium: { kind: "small", size: [1.7, 0.9], spots: [{ x: 12.9, z: 13.2, r: 0, min: 14 }, { x: 3.4, z: 8.4, r: 1, min: 12 }, { on: "table", x: 0, z: 0, r: 0 }] },
        photogarland: { kind: "wall", size: [3.7, 1.4], spots: [{ wall: "z", u: 11.3, v: 4.3, min: 14 }, { wall: "z", u: 10.9, v: 4.3, min: 13 }, { wall: "z", u: 7.8, v: 4.9 }] },
        shelves: { kind: "wall", size: [3.8, 2.6], spots: [{ wall: "x", u: 2.25, v: 4.1 }] },
        poster: { kind: "wall", size: [1.3, 1.1], spots: [{ wall: "x", u: 1.2, v: 2.2 }] },
        pinboard: { kind: "wall", size: [1.9, 2.1], spots: [{ wall: "z", u: 2.1, v: 3.7 }] },
        clock: { kind: "wall", size: [1.4, 1.4], spots: [{ wall: "z", u: 4.9, v: 4.3 }] }
    };
    function sanitizeSpot(id, raw) {
        var def = ITEMS[id];
        if (!def || raw === null || typeof raw !== "object")
            return null;
        var ok = function () {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            return values.every(function (v) { return Number.isFinite(v) && Math.abs(v) < 100; });
        };
        if (def.kind === "wall") {
            return (raw.wall === "x" || raw.wall === "z") && ok(raw.u, raw.v) ? { wall: raw.wall, u: raw.u, v: raw.v } : null;
        }
        if (!ok(raw.x, raw.z) || !Number.isInteger(raw.r) || raw.r < 0 || raw.r > 3)
            return null;
        var spot = { x: raw.x, z: raw.z, r: raw.r };
        if (raw.on !== void 0) {
            if (def.kind !== "small" || !ITEMS[raw.on] || !ITEMS[raw.on].surface)
                return null;
            spot.on = raw.on;
        }
        return spot;
    }
    // docs/game-rules.js
    var game_rules_exports = {};
    __export(game_rules_exports, {
        WEEKDAY_LABELS: function () { return WEEKDAY_LABELS; },
        nextRuleOccurrence: function () { return nextRuleOccurrence; },
        normalizeRule: function () { return normalizeRule; },
        normalizeSlot: function () { return normalizeSlot; },
        normalizeTimeOfDay: function () { return normalizeTimeOfDay; },
        timeOfDayToMs: function () { return timeOfDayToMs; }
    });
    var WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    function normalizeTimeOfDay(v) {
        if (typeof v !== "string")
            return null;
        var m = /^(\d{1,2}):(\d{2})$/.exec(v.trim());
        if (!m)
            return null;
        var h = Math.min(23, Math.max(0, Number(m[1])));
        var min = Math.min(59, Math.max(0, Number(m[2])));
        return "".concat(String(h).padStart(2, "0"), ":").concat(String(min).padStart(2, "0"));
    }
    function timeOfDayToMs(time) {
        var _a = __read(time.split(":").map(Number), 2), h = _a[0], m = _a[1];
        return (h * 60 + m) * 6e4;
    }
    function normalizeSlot(raw) {
        if (!raw || typeof raw !== "object")
            return null;
        var weekday = Math.floor(Number(raw.weekday));
        var time = normalizeTimeOfDay(raw.time);
        if (!Number.isFinite(weekday) || weekday < 0 || weekday > 6 || !time)
            return null;
        return { weekday: weekday, time: time };
    }
    function normalizeRule(raw, _a) {
        var _b = _a === void 0 ? {} : _a, _c = _b.allowOffset, allowOffset = _c === void 0 ? true : _c;
        if (!raw || typeof raw !== "object")
            return null;
        if (raw.kind === "none")
            return null;
        if (raw.kind === "fixed") {
            var slots = Array.isArray(raw.slots) ? raw.slots.map(normalizeSlot).filter(Boolean) : [];
            return slots.length ? { kind: "fixed", slots: slots } : null;
        }
        if (raw.kind === "monthly") {
            var weekday = Math.floor(Number(raw.weekday));
            var time = normalizeTimeOfDay(raw.time);
            if (!Number.isFinite(weekday) || weekday < 0 || weekday > 6 || !time)
                return null;
            return { kind: "monthly", weekday: weekday, first: raw.first !== false, time: time };
        }
        if (raw.kind === "offset" && allowOffset) {
            var ms = Math.floor(Number(raw.ms));
            return Number.isFinite(ms) && ms > 0 ? { kind: "offset", ms: ms } : null;
        }
        return null;
    }
    function daysInMonthOf(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }
    function nthWeekdayOfMonthLocal(year, month, weekday, first) {
        if (weekday === null || weekday === void 0) {
            return new Date(year, month, 1);
        }
        if (first === false) {
            var lastDay = daysInMonthOf(year, month);
            var back = (new Date(year, month, lastDay).getDay() - weekday + 7) % 7;
            return new Date(year, month, lastDay - back);
        }
        var offset = (weekday - new Date(year, month, 1).getDay() + 7) % 7;
        return new Date(year, month, 1 + offset);
    }
    function nextRuleOccurrence(rule, fromMs) {
        var e_2, _a;
        if (!rule)
            return null;
        if (rule.kind === "offset")
            return fromMs + rule.ms;
        if (rule.kind === "monthly") {
            var base = new Date(fromMs);
            for (var m = 0; m <= 13; m++) {
                var d = nthWeekdayOfMonthLocal(base.getFullYear(), base.getMonth() + m, rule.weekday, rule.first !== false);
                var cand = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() + timeOfDayToMs(rule.time);
                if (cand > fromMs)
                    return cand;
            }
            return null;
        }
        if (rule.kind === "fixed") {
            var best = null;
            try {
                for (var _b = __values(rule.slots), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var slot = _c.value;
                    var d = new Date(fromMs);
                    var addDays = (slot.weekday - d.getDay() + 7) % 7;
                    var cand = new Date(d.getFullYear(), d.getMonth(), d.getDate() + addDays).getTime() + timeOfDayToMs(slot.time);
                    if (cand <= fromMs)
                        cand += 7 * 864e5;
                    if (best === null || cand < best)
                        best = cand;
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_2) throw e_2.error; }
            }
            return best;
        }
        return null;
    }
    // docs/game-state.js
    function defaultAchievementStats() {
        return {
            totalCompleted: 0,
            morningCompleted: 0,
            nightCompleted: 0,
            bestStreak: 0,
            funCompleted: 0,
            itemMoves: 0,
            weekendCompleted: 0,
            chainedCompleted: 0,
            bonusCompleted: 0,
            chestsOpened: 0,
            dailyGoalsReached: 0,
            coinsSpent: 0,
            itemsBought: 0
        };
    }
    function defaultState() {
        return {
            coins: 0,
            gems: 0,
            dailyCompleted: 0,
            tasks: [],
            groups: [],
            nextId: 1,
            firstTaskStreak: 0,
            lastFirstTaskDayKey: null,
            weeklyCompleted: 0,
            weekKey: null,
            xp: 0,
            chests: [],
            boostUntil: 0,
            boostCooldownUntil: 0,
            lastDailyMilestone: 0,
            lastWeeklyMilestone: 0,
            ownedItems: [],
            placedItems: [],
            achievements: { unlocked: [], stats: defaultAchievementStats() },
            dayStartHour: 0,
            uiSheetHeightVh: 0,
            roomEnabled: false,
            autoRemoveCompletedDays: 0,
            streakFreezes: 0,
            iceAgeUntil: 0,
            maxStreakSum: 0,
            createdAt: Date.now(),
            lastExportAt: 0,
            backupReminderSnoozedAt: 0,
            completionLog: [],
            lastWeekReviewKey: null
        };
    }
    var state = defaultState();
    function isRecord(v) {
        return v !== null && typeof v === "object" && !Array.isArray(v);
    }
    function num(v, fallback) {
        return typeof v === "number" && Number.isFinite(v) ? v : fallback;
    }
    function str(v, fallback) {
        return typeof v === "string" ? v : fallback;
    }
    var MIGRATE_REWARD = function (raw) { return isRecord(raw) ? {
        coins: num(raw.coins, 0),
        gems: num(raw.gems, 0),
        xp: num(raw.xp, 0),
        chestEarned: raw.chestEarned === true,
        chestId: num(raw.chestId, null),
        firstTaskDay: num(raw.firstTaskDay, 0)
    } : null; };
    var MIGRATE_SUBTASK_REWARD = function (raw) { return isRecord(raw) ? { coins: num(raw.coins, 0), gems: num(raw.gems, 0), xp: num(raw.xp, 0) } : null; };
    function migrateSubtask(st) {
        return {
            id: num(st.id, 0),
            title: str(st.title, "Untitled"),
            difficulty: st.difficulty in COIN_REWARD ? st.difficulty : "easy",
            done: st.done === true,
            chainedAfter: num(st.chainedAfter, 0),
            reward: MIGRATE_SUBTASK_REWARD(st.reward)
        };
    }
    function normalizeNotifyBefore(v) {
        return typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : null;
    }
    var TASK_FIELD_MIGRATORS = {
        id: function (raw, i) { return num(raw.id, i + 1); },
        title: function (raw) { return str(raw.title, "Untitled"); },
        // schema 4: list kept only "group"; schema 5 drops the field (groups live in
        // state.groups). importance/fun still fall back to the old list values.
        importance: function (raw) {
            var n = num(raw.importance, NaN);
            if (Number.isFinite(n))
                return Math.min(10, Math.max(0, Math.round(n)));
            return raw.list === "backlog" ? 2 : raw.list === "fun" ? 3 : 5;
        },
        fun: function (raw) { return raw.fun === true || raw.list === "fun"; },
        difficulty: function (raw) { return raw.difficulty in COIN_REWARD ? raw.difficulty : "easy"; },
        repeat: function (raw) { return REPEAT_VALUES.includes(raw.repeat) ? raw.repeat : "none"; },
        done: function (raw) { return raw.done === true; },
        createdAt: function (raw) { return num(raw.createdAt, Date.now()); },
        completedAt: function (raw) { return typeof raw.completedAt === "number" ? raw.completedAt : null; },
        streak: function (raw) { return num(raw.streak, 0); },
        streakDayKeys: function (raw) { return Array.isArray(raw.streakDayKeys) ? raw.streakDayKeys.filter(function (k) { return typeof k === "string"; }) : []; },
        bonus: function (raw) { return raw.bonus === true; },
        backupReminder: function (raw) { return raw.backupReminder === true; },
        deadline: function (raw) { return typeof raw.deadline === "number" ? raw.deadline : null; },
        deadlineEnabled: function (raw) { return raw.deadlineEnabled !== false; },
        deadlineRule: function (raw) { return normalizeRule(raw.deadlineRule, { allowOffset: true }); },
        resetRule: function (raw) { return normalizeRule(raw.resetRule, { allowOffset: true }); },
        ignoreRule: function (raw) { return normalizeRule(raw.ignoreRule, { allowOffset: false }); },
        // lead time of the deadline notification; null = no notification
        notifyBeforeMs: function (raw) { return normalizeNotifyBefore(raw.notifyBeforeMs); },
        repeatTime: function (raw) { return num(raw.repeatTime, NaN); },
        repeatAfterCompletion: function (raw) { return raw.repeatAfterCompletion === true || raw.repeatCustomFromCompletion === true; },
        repeatWeekdays: function (raw) { return normalizeWeekdays(raw.repeatWeekdays, raw.repeatWeekday); },
        repeatMonthlyWeekday: function (raw) { return raw.repeatMonthlyWeekday == null ? null : Math.min(6, Math.max(0, Math.floor(num(raw.repeatMonthlyWeekday, 0)))); },
        repeatMonthlyFirst: function (raw) { return raw.repeatMonthlyFirst === true; },
        repeatCustomMs: function (raw) { return Math.max(6e4, num(raw.repeatCustomMs, CUSTOM_REPEAT_DEFAULT_MS)); },
        chainedAfter: function (raw) { return num(raw.chainedAfter, 0); },
        groupId: function (raw) { return typeof raw.groupId === "number" ? raw.groupId : null; },
        pinned: function (raw) { return raw.pinned === true; },
        streakFreezeKey: function (raw) { return typeof raw.streakFreezeKey === "string" ? raw.streakFreezeKey : null; },
        timeLimit: function (raw) { return num(raw.timeLimit, 0); },
        startedAt: function (raw) { return num(raw.startedAt, 0); },
        ratedDifficulty: function (raw) { var _a; return (_a = raw.ratedDifficulty) !== null && _a !== void 0 ? _a : null; },
        difficultySuggested: function (raw) { return raw.difficultySuggested === true; },
        completedViaSubtasks: function (raw) { return raw.completedViaSubtasks === true; },
        reward: function (raw) { return MIGRATE_REWARD(raw.reward); },
        subtasks: function (raw) { return Array.isArray(raw.subtasks) ? raw.subtasks.filter(isRecord).map(migrateSubtask) : []; }
    };
    function migrateTask(raw, i) {
        var e_3, _a;
        if (!isRecord(raw))
            return null;
        var task = {};
        try {
            for (var _b = __values(Object.entries(TASK_FIELD_MIGRATORS)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var _d = __read(_c.value, 2), field = _d[0], migrate = _d[1];
                task[field] = migrate(raw, i);
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return task;
    }
    function ownedItemIds(raw) {
        return Array.isArray(raw.ownedItems) ? raw.ownedItems.filter(function (id) { return SHOP_ITEMS.some(function (it) { return it.id === id; }); }) : [];
    }
    function normalizePlaced(itemId, spot) {
        return { itemId: itemId, spot: sanitizeSpot(itemId, spot), placementVersion: PLACEMENT_VERSION };
    }
    function migratePlacedItems(rawPlaced, ownedIds) {
        var e_4, _a;
        var saved = /* @__PURE__ */ new Map();
        try {
            for (var _b = __values(Array.isArray(rawPlaced) ? rawPlaced : []), _c = _b.next(); !_c.done; _c = _b.next()) {
                var p = _c.value;
                if (isRecord(p) && p.placementVersion === PLACEMENT_VERSION && !saved.has(p.itemId))
                    saved.set(p.itemId, p.spot);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return ownedIds.map(function (id) { var _a; return normalizePlaced(id, (_a = saved.get(id)) !== null && _a !== void 0 ? _a : null); });
    }
    function migrateAchievements(raw) {
        var e_5, _a;
        var stats = defaultAchievementStats();
        var rawStats = isRecord(raw) && isRecord(raw.stats) ? raw.stats : {};
        try {
            for (var _b = __values(Object.keys(stats)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var key = _c.value;
                stats[key] = num(rawStats[key], 0);
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_5) throw e_5.error; }
        }
        var validIds = new Set(ACHIEVEMENTS.map(function (a) { return a.id; }));
        var unlocked = Array.isArray(raw && raw.unlocked) ? raw.unlocked.filter(function (id) { return validIds.has(id); }) : [];
        return { unlocked: unlocked, stats: stats };
    }
    function migrateState(raw) {
        var e_6, _a, e_7, _b;
        var _c, _d;
        if (!isRecord(raw))
            return null;
        var ownedIds = ownedItemIds(raw);
        var rawTasks = Array.isArray(raw.tasks) ? raw.tasks : [];
        var legacyGroupTasks = rawTasks.filter(function (t) { return isRecord(t) && t.list === "group"; });
        var rawGroups = __spreadArray(__spreadArray([], __read(Array.isArray(raw.groups) ? raw.groups : []), false), __read(legacyGroupTasks), false);
        var tasks = rawTasks.filter(function (t) { return !(isRecord(t) && t.list === "group"); }).map(migrateTask).filter(Boolean);
        var seenGroupIds = /* @__PURE__ */ new Set();
        var nextGroupId = tasks.reduce(function (m, t) { return Math.max(m, t.id); }, 0) + 1;
        var freshGroupId = function () {
            while (seenGroupIds.has(nextGroupId))
                nextGroupId++;
            return nextGroupId++;
        };
        var groups = [];
        try {
            for (var _e = __values(rawGroups.filter(isRecord)), _f = _e.next(); !_f.done; _f = _e.next()) {
                var g = _f.value;
                var rawId = num(g.id, 0);
                if (Number.isInteger(rawId) && rawId > 0 && seenGroupIds.has(rawId))
                    continue;
                var id = Number.isInteger(rawId) && rawId > 0 ? rawId : freshGroupId();
                seenGroupIds.add(id);
                groups.push({ id: id, title: str(g.title, "Group"), createdAt: num(g.createdAt, Date.now()) });
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_a = _e.return)) _a.call(_e);
            }
            finally { if (e_6) throw e_6.error; }
        }
        try {
            for (var tasks_1 = __values(tasks), tasks_1_1 = tasks_1.next(); !tasks_1_1.done; tasks_1_1 = tasks_1.next()) {
                var t = tasks_1_1.value;
                if (t.groupId !== null && !seenGroupIds.has(t.groupId))
                    t.groupId = null;
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (tasks_1_1 && !tasks_1_1.done && (_b = tasks_1.return)) _b.call(tasks_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
        var allIds = __spreadArray(__spreadArray([], __read(tasks.map(function (t) { return t.id; })), false), __read(groups.map(function (g) { return g.id; })), false);
        return {
            coins: num(raw.coins, 0),
            gems: num(raw.gems, 0),
            dailyCompleted: num(raw.dailyCompleted, 0),
            tasks: tasks,
            groups: groups,
            nextId: num(raw.nextId, allIds.length ? Math.max.apply(Math, __spreadArray([], __read(allIds), false)) + 1 : 1),
            firstTaskStreak: num(raw.firstTaskStreak, 0),
            lastFirstTaskDayKey: str(raw.lastFirstTaskDayKey, null),
            weeklyCompleted: num(raw.weeklyCompleted, 0),
            weekKey: str(raw.weekKey, null),
            xp: num(raw.xp, 0),
            chests: Array.isArray(raw.chests) ? raw.chests.filter(isRecord).map(function (c) { return ({
                id: num(c.id, 0),
                earnedAt: num(c.earnedAt, 0),
                opened: c.opened === true,
                openedAt: num(c.openedAt, 0),
                openDelayMs: num(c.openDelayMs, CHEST_OPEN_MS),
                contents: null
            }); }) : [],
            boostUntil: num(raw.boostUntil, 0),
            boostCooldownUntil: num(raw.boostCooldownUntil, 0),
            lastDailyMilestone: (_c = raw.lastDailyMilestone) !== null && _c !== void 0 ? _c : 0,
            lastWeeklyMilestone: (_d = raw.lastWeeklyMilestone) !== null && _d !== void 0 ? _d : 0,
            ownedItems: ownedIds,
            placedItems: migratePlacedItems(raw.placedItems, ownedIds),
            achievements: migrateAchievements(raw.achievements),
            dayStartHour: Math.min(23, Math.max(0, Math.floor(num(raw.dayStartHour, 0)))),
            uiSheetHeightVh: Math.min(95, Math.max(0, num(raw.uiSheetHeightVh, 0))),
            roomEnabled: raw.roomEnabled === true,
            autoRemoveCompletedDays: Math.max(0, Math.floor(num(raw.autoRemoveCompletedDays, 0))),
            streakFreezes: num(raw.streakFreezes, 0),
            iceAgeUntil: Math.max(0, num(raw.iceAgeUntil, 0)),
            maxStreakSum: Math.max(0, Math.floor(num(raw.maxStreakSum, 0))),
            createdAt: num(raw.createdAt, Date.now()),
            lastExportAt: num(raw.lastExportAt, 0),
            backupReminderSnoozedAt: num(raw.backupReminderSnoozedAt, 0),
            completionLog: Array.isArray(raw.completionLog) ? raw.completionLog.filter(isRecord).map(function (e) {
                var _a;
                return ({
                    title: str(e.title, ""),
                    difficulty: (_a = e.difficulty) !== null && _a !== void 0 ? _a : null,
                    coins: num(e.coins, 0),
                    gems: num(e.gems, 0),
                    xp: num(e.xp, 0),
                    completedAt: num(e.completedAt, 0),
                    weekKey: str(e.weekKey, null)
                });
            }).slice(-500) : [],
            lastWeekReviewKey: str(raw.lastWeekReviewKey, null)
        };
    }
    function loadState() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw)
                return null;
            var data = JSON.parse(raw);
            if (!isRecord(data))
                return null;
            if (data.schemaVersion !== void 0 && data.schemaVersion > SCHEMA_VERSION) {
                return null;
            }
            return migrateState(data.state);
        }
        catch (_a) {
            return null;
        }
    }
    function exportState() {
        return JSON.stringify({ schemaVersion: SCHEMA_VERSION, state: state }, null, 2);
    }
    function noteExport() {
        state.lastExportAt = Date.now();
        saveState();
    }
    function importState(data) {
        if (!isRecord(data) || data.schemaVersion > SCHEMA_VERSION)
            return false;
        var migrated = migrateState(data.state);
        if (!migrated)
            return false;
        Object.assign(state, migrated);
        saveState();
        return true;
    }
    function resetState() {
        Object.assign(state, defaultState());
        try {
            localStorage.removeItem(STORAGE_KEY);
        }
        catch (_a) {
        }
    }
    function totalStreakSum() {
        return state.tasks.reduce(function (sum, t) { return sum + (t.streak > 0 ? t.streak : 0); }, 0);
    }
    function saveState() {
        state.maxStreakSum = Math.max(state.maxStreakSum, totalStreakSum());
        var payload = JSON.stringify({ schemaVersion: SCHEMA_VERSION, state: state });
        try {
            localStorage.setItem(STORAGE_KEY, payload);
        }
        catch (_a) {
        }
        try {
            if (typeof window.__mirrorStateHook === "function")
                window.__mirrorStateHook(payload);
        }
        catch (_b) {
        }
        window.dispatchEvent(new CustomEvent("game-state-changed"));
    }
    function clampWeekdays(raw) {
        if (!Array.isArray(raw))
            return [];
        return __spreadArray([], __read(new Set(raw.map(function (d) { return Math.floor(Number(d)); }).filter(function (d) { return d >= 0 && d <= 6; }))), false).sort(function (a, b) { return a - b; });
    }
    function normalizeWeekdays(raw, legacySingle) {
        var fromArray = clampWeekdays(raw);
        if (fromArray.length > 0)
            return fromArray;
        if (Number.isFinite(legacySingle)) {
            return [Math.min(6, Math.max(0, Math.floor(legacySingle)))];
        }
        return [1];
    }
    var ui = {
        render: function () {
        },
        showToast: function () {
        },
        promptDifficultyRating: function () {
        }
    };
    function emitRender() {
        ui.render();
    }
    function emitToast(message) {
        ui.showToast(message);
    }
    function emitPromptDifficultyRating(task) {
        ui.promptDifficultyRating(task);
    }
    function itemIsOwned(id) {
        return state.ownedItems.includes(id);
    }
    // docs/game-schedule.js
    var game_schedule_exports = {};
    __export(game_schedule_exports, {
        checkRecurringTasks: function () { return checkRecurringTasks; },
        dayKey: function () { return dayKey; },
        daysInMonth: function () { return daysInMonth; },
        enabledAtMs: function () { return enabledAtMs; },
        fiveMinKey: function () { return fiveMinKey; },
        ignoreWindow: function () { return ignoreWindow; },
        isIgnored: function () { return isIgnored; },
        isoWeek: function () { return isoWeek; },
        isoWeekKey: function () { return isoWeekKey; },
        nextDeadlineFor: function () { return nextDeadlineFor; },
        nextOccurrence: function () { return nextOccurrence; },
        nextTimeOfDay: function () { return nextTimeOfDay; },
        nthWeekdayOfMonth: function () { return nthWeekdayOfMonth; },
        prevRepeatKey: function () { return prevRepeatKey; },
        randomMultiplier: function () { return randomMultiplier; },
        repeatKey: function () { return repeatKey; },
        streakBonus: function () { return streakBonus; },
        streakHasFailed: function () { return streakHasFailed; },
        timeOfDayMs: function () { return timeOfDayMs; }
    });
    function randomMultiplier() {
        return MULTIPLIER_MIN + Math.random() * (MULTIPLIER_MAX - MULTIPLIER_MIN);
    }
    function streakBonus(streak) {
        if (streak < STREAK_BONUS_START_DAY)
            return 1;
        var extraDays = streak - STREAK_BONUS_START_DAY + 1;
        return Math.min(STREAK_BONUS_MAX, 1 + extraDays * STREAK_BONUS_PER_DAY);
    }
    function shiftedDate(ts) {
        var _a;
        var d = new Date(ts);
        d.setHours(d.getHours() - ((_a = state.dayStartHour) !== null && _a !== void 0 ? _a : 0));
        return d;
    }
    function dayKey(ts) {
        var d = shiftedDate(ts);
        return "".concat(d.getFullYear(), "-").concat(d.getMonth() + 1, "-").concat(d.getDate());
    }
    function fiveMinKey(ts) {
        return "".concat(dayKey(ts), "-").concat(Math.floor(ts / 3e5));
    }
    var REPEAT_KEY_BUILDERS = {
        custom: function (ts) { return fiveMinKey(ts); },
        weekly: function (ts) {
            var d = shiftedDate(ts);
            return "".concat(d.getFullYear(), "-W").concat(isoWeek(d));
        },
        monthly: function (ts) {
            var d = shiftedDate(ts);
            return "".concat(d.getFullYear(), "-").concat(d.getMonth() + 1);
        }
    };
    function repeatKey(task, ts) {
        var builder = REPEAT_KEY_BUILDERS[task.repeat];
        return builder ? builder(ts) : dayKey(ts);
    }
    function isoWeek(d) {
        var date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
        var dayNum = (date.getUTCDay() + 6) % 7;
        date.setUTCDate(date.getUTCDate() - dayNum + 3);
        var firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
        var firstDayNum = (firstThursday.getUTCDay() + 6) % 7;
        firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayNum + 3);
        return 1 + Math.round((date - firstThursday) / 6048e5);
    }
    function prevRepeatKey(task, ts) {
        if (task.repeat === "monthly") {
            var d2 = new Date(ts);
            d2.setMonth(d2.getMonth() - 1);
            return repeatKey(task, d2.getTime());
        }
        if (task.repeat === "custom") {
            return fiveMinKey(ts - (task.repeatCustomMs || CUSTOM_REPEAT_DEFAULT_MS));
        }
        if (task.repeat === "weekly") {
            var d2 = new Date(ts);
            d2.setDate(d2.getDate() - 7);
            return repeatKey(task, d2.getTime());
        }
        var d = new Date(ts);
        d.setDate(d.getDate() - 1);
        return dayKey(d.getTime());
    }
    function nextTimeOfDay(minutes) {
        var next = /* @__PURE__ */ new Date();
        next.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
        if (next.getTime() <= Date.now())
            next.setDate(next.getDate() + 1);
        return next.getTime();
    }
    function timeOfDayMs(repeatTime) {
        return Number.isFinite(repeatTime) ? Math.floor(repeatTime / 60) * 36e5 + repeatTime % 60 * 6e4 : 0;
    }
    function nextOccurrence(task, fromMs) {
        if (fromMs === void 0) { fromMs = Date.now(); }
        var repeat = task.repeat;
        if (repeat === "custom") {
            var interval = task.repeatCustomMs || CUSTOM_REPEAT_DEFAULT_MS;
            if (task.repeatAfterCompletion)
                return fromMs + interval;
            var anchor = task.createdAt || fromMs;
            var n = Math.floor((fromMs - anchor) / interval) + 1;
            return anchor + n * interval;
        }
        var base = Number.isFinite(fromMs) ? fromMs : Date.now();
        var d = new Date(base);
        var tod = timeOfDayMs(task.repeatTime);
        if (repeat === "daily") {
            d.setDate(d.getDate() + 1);
            d.setHours(0, 0, 0, 0);
            d.setTime(d.getTime() + tod);
            if (d.getTime() <= base)
                d.setTime(d.getTime() + 864e5);
            return d.getTime();
        }
        if (repeat === "weekly") {
            var weekdays = task.repeatWeekdays || [];
            for (var offset = 0; offset <= 7; offset++) {
                var candidate = new Date(base);
                candidate.setDate(candidate.getDate() + offset);
                if (!weekdays.includes(candidate.getDay()))
                    continue;
                candidate.setHours(0, 0, 0, 0);
                candidate.setTime(candidate.getTime() + tod);
                if (candidate.getTime() > base)
                    return candidate.getTime();
            }
            return Infinity;
        }
        if (repeat === "monthly") {
            for (var m = 1; m <= 2; m++) {
                var next = nthWeekdayOfMonth(d.getFullYear(), d.getMonth() + m, task.repeatMonthlyWeekday, task.repeatMonthlyFirst !== false);
                next.setHours(0, 0, 0, 0);
                next.setTime(next.getTime() + tod);
                if (next.getTime() > base)
                    return next.getTime();
            }
            return Infinity;
        }
        return Infinity;
    }
    function nextDeadlineFor(task, fromMs) {
        var _a;
        if (fromMs === void 0) { fromMs = Date.now(); }
        if (task.deadlineRule) {
            var base = task.deadlineRule.kind === "offset" ? (_a = task.completedAt) !== null && _a !== void 0 ? _a : fromMs : fromMs;
            var at = nextRuleOccurrence(task.deadlineRule, base);
            if (at !== null)
                return at;
        }
        return nextOccurrence(task, fromMs);
    }
    function ignoreWindow(task, now) {
        var e_8, _a;
        if (now === void 0) { now = Date.now(); }
        var rule = task.ignoreRule;
        if (!rule || rule.kind !== "fixed" || !rule.slots.length)
            return null;
        var start = null;
        try {
            for (var _b = __values(rule.slots), _c = _b.next(); !_c.done; _c = _b.next()) {
                var slot = _c.value;
                var d = new Date(now);
                var back = (d.getDay() - slot.weekday + 7) % 7;
                var cand = new Date(d.getFullYear(), d.getMonth(), d.getDate() - back).getTime() + timeOfDayToMs(slot.time);
                if (cand > now)
                    cand -= 7 * 864e5;
                if (start === null || cand > start)
                    start = cand;
            }
        }
        catch (e_8_1) { e_8 = { error: e_8_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_8) throw e_8.error; }
        }
        if (start === null || now < start)
            return null;
        var resetAt = task.resetRule ? nextRuleOccurrence(task.resetRule, start) : nextOccurrence(task, start);
        if (resetAt === null || !Number.isFinite(resetAt))
            return { start: start, end: Infinity };
        if (now >= resetAt)
            return null;
        return { start: start, end: resetAt };
    }
    function isIgnored(task, now) {
        if (now === void 0) { now = Date.now(); }
        return ignoreWindow(task, now) !== null;
    }
    function enabledAtMs(task, now) {
        if (now === void 0) { now = Date.now(); }
        if (task.done && task.completedAt != null && task.repeat !== "none" && task.repeat !== "manual") {
            var r = task.resetRule ? nextRuleOccurrence(task.resetRule, task.completedAt) : nextOccurrence(task, task.completedAt);
            return r !== null && Number.isFinite(r) ? r : null;
        }
        var win = ignoreWindow(task, now);
        if (win && Number.isFinite(win.end))
            return win.end;
        return null;
    }
    function daysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }
    function nthWeekdayOfMonth(year, month, weekday, first) {
        if (weekday === null || weekday === void 0) {
            return new Date(year, month, 1);
        }
        if (first === false) {
            var lastDay = daysInMonth(year, month);
            var back = (new Date(year, month, lastDay).getDay() - weekday + 7) % 7;
            return new Date(year, month, lastDay - back);
        }
        var offset = (weekday - new Date(year, month, 1).getDay() + 7) % 7;
        return new Date(year, month, 1 + offset);
    }
    function streakHasFailed(task, now) {
        if (state.iceAgeUntil > now)
            return false;
        if (task.streak === 0 || task.streakDayKeys.length === 0)
            return false;
        var lastKey = task.streakDayKeys[task.streakDayKeys.length - 1];
        var currentKey = repeatKey(task, now);
        if (lastKey === currentKey)
            return false;
        var prevKey = prevRepeatKey(task, now);
        if (lastKey === prevKey)
            return false;
        if (task.streakFreezeKey === prevKey)
            return false;
        return true;
    }
    function checkRecurringTasks() {
        var e_9, _a, e_10, _b;
        var now = Date.now();
        var changed = false;
        try {
            for (var _c = __values(state.tasks), _d = _c.next(); !_d.done; _d = _c.next()) {
                var task = _d.value;
                if (task.repeat === "none" || task.repeat === "manual")
                    continue;
                if (task.done && task.completedAt !== null) {
                    var resetAt = task.resetRule ? nextRuleOccurrence(task.resetRule, task.completedAt) : nextOccurrence(task, task.completedAt);
                    if (resetAt !== null && resetAt <= now) {
                        task.done = false;
                        task.completedAt = null;
                        try {
                            for (var _e = (e_10 = void 0, __values(task.subtasks)), _f = _e.next(); !_f.done; _f = _e.next()) {
                                var st = _f.value;
                                st.done = false;
                                st.reward = null;
                            }
                        }
                        catch (e_10_1) { e_10 = { error: e_10_1 }; }
                        finally {
                            try {
                                if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
                            }
                            finally { if (e_10) throw e_10.error; }
                        }
                        var next = nextDeadlineFor(task, now);
                        task.deadline = next === null || next === Infinity ? task.deadline : next;
                        var hadBonus = task.bonus;
                        task.bonus = Math.random() < BONUS_TASK_RATE;
                        if (task.bonus && !hadBonus)
                            emitToast("".concat(ICONS.star, " \"").concat(task.title, "\" has a bonus reward this time!"));
                        if (hadBonus !== task.bonus)
                            changed = true;
                        changed = true;
                    }
                }
                else if (task.deadline && task.deadline <= now && task.deadlineEnabled !== false) {
                    var resetAt = task.resetRule ? nextRuleOccurrence(task.resetRule, task.deadline) : nextOccurrence(task, task.deadline);
                    if (resetAt !== null && Number.isFinite(resetAt) && resetAt <= now) {
                        var next = nextDeadlineFor(task, now);
                        if (next !== null && Number.isFinite(next) && next > task.deadline) {
                            task.deadline = next;
                            changed = true;
                        }
                    }
                }
                if (streakHasFailed(task, now)) {
                    if (state.streakFreezes > 0) {
                        state.streakFreezes -= 1;
                        task.streakFreezeKey = prevRepeatKey(task, now);
                        emitToast("".concat(ICONS.flag, " Streak freeze used ").concat(ICONS.emDash, " \"").concat(task.title, "\" keeps its ").concat(ICONS.fire, " ").concat(task.streak, " streak"));
                    }
                    else {
                        task.streak = 0;
                        task.streakDayKeys = [];
                    }
                    changed = true;
                }
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_9) throw e_9.error; }
        }
        if (changed) {
            saveState();
            emitRender();
        }
    }
    function isoWeekKey(ts) {
        var d = shiftedDate(ts);
        return "".concat(d.getFullYear(), "-").concat(isoWeek(d));
    }
    // docs/game-progression.js
    var game_progression_exports = {};
    __export(game_progression_exports, {
        applyFirstTaskBonus: function () { return applyFirstTaskBonus; },
        chestReady: function () { return chestReady; },
        firstTaskTier: function () { return firstTaskTier; },
        isBoostActive: function () { return isBoostActive; },
        levelFromXp: function () { return levelFromXp; },
        levelStartXp: function () { return levelStartXp; },
        maybeStartBoost: function () { return maybeStartBoost; },
        rolloverCheckpoints: function () { return rolloverCheckpoints; },
        xpForLevel: function () { return xpForLevel; }
    });
    function firstTaskTier(streak) {
        if (streak >= 7)
            return "day7";
        if (streak >= 3)
            return "day3_6";
        return "day1_2";
    }
    function xpForLevel(level) {
        return XP_BASE_LEVEL * level * (level + 1) / 2;
    }
    function levelFromXp(xp) {
        var level = 1;
        while (xp >= xpForLevel(level + 1))
            level++;
        return level;
    }
    function levelStartXp(level) {
        return level === 1 ? 0 : xpForLevel(level);
    }
    function chestReady(chest) {
        var _a;
        if (chest.opened)
            return false;
        var openDelay = (_a = chest.openDelayMs) !== null && _a !== void 0 ? _a : CHEST_OPEN_MS;
        return Date.now() - chest.earnedAt >= openDelay;
    }
    function isBoostActive() {
        return Date.now() < state.boostUntil;
    }
    function maybeStartBoost() {
        if (isBoostActive())
            return;
        if (Date.now() < state.boostCooldownUntil)
            return;
        if (Math.random() >= BOOST_CHANCE_PER_COMPLETION)
            return;
        state.boostUntil = Date.now() + BOOST_DURATION_MS;
        state.boostCooldownUntil = state.boostUntil + BOOST_COOLDOWN_MS;
        emitToast("".concat(ICONS.bolt, " Reward boost active! x").concat(BOOST_MULT, " for 1h"));
    }
    function rolloverCheckpoints() {
        var now = Date.now();
        var today = dayKey(now);
        var changed = false;
        if (state.lastFirstTaskDayKey !== today && state.dailyCompleted > 0) {
            state.dailyCompleted = 0;
            state.lastDailyMilestone = 0;
            changed = true;
        }
        var week = isoWeekKey(now);
        if (state.weekKey !== week) {
            state.weekKey = week;
            state.weeklyCompleted = 0;
            state.lastWeeklyMilestone = 0;
            changed = true;
        }
        if (changed)
            saveState();
    }
    function applyFirstTaskBonus() {
        var now = Date.now();
        var today = dayKey(now);
        if (state.lastFirstTaskDayKey === today)
            return null;
        var yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        state.firstTaskStreak = state.lastFirstTaskDayKey === dayKey(yesterday.getTime()) ? state.firstTaskStreak + 1 : 1;
        state.lastFirstTaskDayKey = today;
        var tier = firstTaskTier(state.firstTaskStreak);
        var coins = Math.round(FIRST_TASK_COINS_MULT[tier] * 10);
        var gems = Math.random() < FIRST_TASK_GEM_CHANCE[tier] ? GEM_BONUS_AMOUNT : 0;
        return { coins: coins, gems: gems, streak: state.firstTaskStreak };
    }
    // docs/game-rewards.js
    var game_rewards_exports = {};
    __export(game_rewards_exports, {
        achievementById: function () { return achievementById; },
        achievementIsUnlocked: function () { return achievementIsUnlocked; },
        achievementProgressFromCompletion: function () { return achievementProgressFromCompletion; },
        announceAchievements: function () { return announceAchievements; },
        announceLevelUp: function () { return announceLevelUp; },
        applyTimeBonus: function () { return applyTimeBonus; },
        awardSubtask: function () { return awardSubtask; },
        baseReward: function () { return baseReward; },
        buildRewardMessage: function () { return buildRewardMessage; },
        clawBackMilestone: function () { return clawBackMilestone; },
        computeReward: function () { return computeReward; },
        earnChest: function () { return earnChest; },
        grantMilestone: function () { return grantMilestone; },
        grantMilestones: function () { return grantMilestones; },
        grantXpAndCoins: function () { return grantXpAndCoins; },
        openChest: function () { return openChest; },
        reachedGoalCount: function () { return reachedGoalCount; },
        reachedWeeklyGoalCount: function () { return reachedWeeklyGoalCount; },
        timeBonusEarned: function () { return timeBonusEarned; },
        trackAchievement: function () { return trackAchievement; },
        trackDailyGoal: function () { return trackDailyGoal; },
        updateStreak: function () { return updateStreak; }
    });
    function openChest(chest) {
        if (!chestReady(chest))
            return;
        chest.opened = true;
        chest.openedAt = Date.now();
        announceAchievements(trackAchievement({
            chestsOpened: state.achievements.stats.chestsOpened + 1
        }));
        var coins = CHEST_COINS[Math.floor(Math.random() * CHEST_COINS.length)];
        var gems = CHEST_GEMS[Math.floor(Math.random() * CHEST_GEMS.length)];
        var xp = CHEST_XP[Math.floor(Math.random() * CHEST_XP.length)];
        var leveledUp = grantXpAndCoins(coins, gems, xp);
        emitToast("".concat(ICONS.chest, " +").concat(coins, " ").concat(ICONS.coin, " +").concat(gems, " ").concat(ICONS.gem) + (leveledUp ? " ".concat(ICONS.emDash, " Level up!") : ""));
        saveState();
        emitRender();
    }
    function grantXpAndCoins(coins, gems, xp) {
        var xpBefore = levelFromXp(state.xp);
        state.coins += coins;
        state.gems += gems;
        state.xp += xp;
        return levelFromXp(state.xp) > xpBefore;
    }
    function announceLevelUp() {
        emitToast("".concat(ICONS.party, " Level up! You are now level ").concat(levelFromXp(state.xp)));
    }
    function awardSubtask(subtask) {
        var _a = baseReward(subtask.difficulty), coins = _a.coins, xp = _a.xp;
        var leveledUp = grantXpAndCoins(coins, 0, xp);
        subtask.reward = { coins: coins, gems: 0, xp: xp };
        if (leveledUp) {
            announceLevelUp();
        }
        else if (coins > 0) {
            emitToast("+".concat(coins, " ").concat(ICONS.coin));
        }
    }
    function reachedGoalCount(count) {
        return DAILY_GOALS.filter(function (g) { return g <= count; }).length;
    }
    function updateStreak(task, completedAt) {
        if (task.repeat === "none")
            return;
        var key = repeatKey(task, completedAt);
        if (task.streakDayKeys.includes(key))
            return;
        var lastKey = task.streakDayKeys[task.streakDayKeys.length - 1];
        task.streak = lastKey === prevRepeatKey(task, completedAt) ? task.streak + 1 : 1;
        task.streakDayKeys.push(key);
    }
    function baseReward(difficulty, streakMult) {
        if (streakMult === void 0) { streakMult = 1; }
        var base = COIN_REWARD[difficulty] * streakMult;
        var mult = randomMultiplier();
        var coins = Math.round(base * mult);
        if (isBoostActive())
            coins = Math.round(coins * BOOST_MULT);
        return { coins: coins, xp: XP_REWARD[difficulty] || 0, mult: mult };
    }
    function timeBonusEarned(task) {
        if (!task.timeLimit || !task.startedAt)
            return false;
        return Date.now() - task.startedAt <= task.timeLimit * 6e4;
    }
    function applyTimeBonus(task, reward) {
        if (!timeBonusEarned(task))
            return 0;
        var bonus = TIME_BONUS_COINS[task.difficulty] || 0;
        reward.coins += bonus;
        return bonus;
    }
    function computeReward(task) {
        var streakMult = task.streak > 0 ? streakBonus(task.streak) : 1;
        var reward = baseReward(task.difficulty, streakMult);
        reward.gems = 0;
        if (GEM_CHANCE[task.difficulty] !== void 0 && Math.random() < GEM_CHANCE[task.difficulty]) {
            reward.gems += GEM_BONUS_AMOUNT;
        }
        if (task.bonus) {
            reward.coins += BONUS_TASK_COINS;
            reward.gems += BONUS_TASK_GEMS;
        }
        reward.timeBonus = applyTimeBonus(task, reward);
        return reward;
    }
    function earnChest(openDelayMs) {
        var chest = {
            id: state.nextId++,
            earnedAt: Date.now(),
            opened: false,
            openedAt: 0,
            contents: null,
            openDelayMs: openDelayMs !== null && openDelayMs !== void 0 ? openDelayMs : CHEST_OPEN_MS
        };
        state.chests.push(chest);
        return chest.id;
    }
    function reachedWeeklyGoalCount(count) {
        return WEEKLY_GOALS.filter(function (g) { return g <= count; }).length;
    }
    function grantMilestone(reached, milestoneKey, rewardAmount) {
        var _a;
        if (reached <= ((_a = state[milestoneKey]) !== null && _a !== void 0 ? _a : 0))
            return 0;
        state.coins += rewardAmount;
        state[milestoneKey] = reached;
        return rewardAmount;
    }
    function trackDailyGoal() {
        announceAchievements(trackAchievement({
            dailyGoalsReached: reachedGoalCount(state.dailyCompleted)
        }));
    }
    function clawBackMilestone(reached, milestoneKey, rewardAmount) {
        if (state[milestoneKey] === void 0 || reached >= state[milestoneKey])
            return;
        state.coins = Math.max(0, state.coins - rewardAmount);
        state[milestoneKey] = void 0;
    }
    function grantMilestones() {
        return {
            dailyReward: grantMilestone(reachedGoalCount(state.dailyCompleted), "lastDailyMilestone", GOAL_REWARD),
            weeklyReward: grantMilestone(reachedWeeklyGoalCount(state.weeklyCompleted), "lastWeeklyMilestone", WEEKLY_GOAL_REWARD)
        };
    }
    function buildRewardMessage(task, reward, firstBonus) {
        var parts = [];
        if (reward.coins > 0)
            parts.push("".concat(reward.coins, " ").concat(ICONS.coin));
        if (reward.gems > 0)
            parts.push("".concat(reward.gems, " ").concat(ICONS.gem));
        if (parts.length === 0)
            parts.push("0 " + ICONS.coin);
        var msg = "+" + parts.join(" + ");
        if (reward.mult > 1.05)
            msg += " (x".concat(reward.mult.toFixed(2), ")");
        if (task.streak > 1)
            msg += " ".concat(ICONS.fire, " ").concat(task.streak);
        if (reward.timeBonus > 0)
            msg += " ".concat(ICONS.timeLimit, " +").concat(reward.timeBonus, " on time");
        if (firstBonus && firstBonus.streak >= 3) {
            msg += " ".concat(ICONS.sunrise, " first task x").concat(state.firstTaskStreak);
        }
        return msg;
    }
    function achievementById(id) {
        return ACHIEVEMENTS.find(function (a) { return a.id === id; }) || null;
    }
    function achievementIsUnlocked(id) {
        return state.achievements.unlocked.includes(id);
    }
    function trackAchievement(progress) {
        var e_11, _a, e_12, _b;
        var stats = state.achievements.stats;
        try {
            for (var _c = __values(Object.entries(progress)), _d = _c.next(); !_d.done; _d = _c.next()) {
                var _e = __read(_d.value, 2), key = _e[0], value = _e[1];
                if (typeof value === "number")
                    stats[key] = Math.max(stats[key], value);
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_11) throw e_11.error; }
        }
        var collectorGoal = ACHIEVEMENTS.find(function (a) { return a.id === "collector"; }).goal;
        var checks = [
            ["first_step", stats.totalCompleted >= 1],
            ["task_master", stats.totalCompleted >= 25],
            ["streak_3", stats.bestStreak >= 3],
            ["early_bird", stats.morningCompleted >= 5],
            ["night_owl", stats.nightCompleted >= 5],
            ["collector", state.ownedItems.length >= collectorGoal],
            ["redecorator", stats.itemMoves >= 10],
            ["fun_lover", stats.funCompleted >= 10],
            ["weekend_warrior", stats.weekendCompleted >= 5],
            ["marathon", stats.totalCompleted >= 100],
            ["chain_gang", stats.chainedCompleted >= 5],
            ["bonus_hunter", stats.bonusCompleted >= 5],
            ["chests_opened", stats.chestsOpened >= 5],
            ["goal_getter", stats.dailyGoalsReached >= 5],
            ["big_spender", stats.coinsSpent >= 500],
            ["decorator", stats.itemsBought >= 1]
        ];
        var newly = [];
        try {
            for (var checks_1 = __values(checks), checks_1_1 = checks_1.next(); !checks_1_1.done; checks_1_1 = checks_1.next()) {
                var _f = __read(checks_1_1.value, 2), id = _f[0], reached = _f[1];
                if (reached && !achievementIsUnlocked(id)) {
                    state.achievements.unlocked.push(id);
                    newly.push(id);
                }
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (checks_1_1 && !checks_1_1.done && (_b = checks_1.return)) _b.call(checks_1);
            }
            finally { if (e_12) throw e_12.error; }
        }
        return newly;
    }
    function announceAchievements(ids) {
        var e_13, _a;
        try {
            for (var ids_1 = __values(ids), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
                var id = ids_1_1.value;
                var a = achievementById(id);
                if (a)
                    emitToast("".concat(ICONS.trophy, " Achievement unlocked: ").concat(a.name, "!"));
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (ids_1_1 && !ids_1_1.done && (_a = ids_1.return)) _a.call(ids_1);
            }
            finally { if (e_13) throw e_13.error; }
        }
    }
    function achievementProgressFromCompletion(task, completedAt) {
        var date = new Date(completedAt);
        var stats = state.achievements.stats;
        return {
            totalCompleted: stats.totalCompleted + 1,
            morningCompleted: stats.morningCompleted + (date.getHours() < MORNING_END_HOUR ? 1 : 0),
            nightCompleted: stats.nightCompleted + (date.getHours() >= NIGHT_START_HOUR ? 1 : 0),
            weekendCompleted: stats.weekendCompleted + (date.getDay() === 0 || date.getDay() === 6 ? 1 : 0),
            bestStreak: Math.max(stats.bestStreak, task.streak || 0),
            chainedCompleted: stats.chainedCompleted + (task.chainedAfter ? 1 : 0),
            bonusCompleted: stats.bonusCompleted + (task.bonus ? 1 : 0)
        };
    }
    // docs/game-tasks.js
    var game_tasks_exports = {};
    __export(game_tasks_exports, {
        EDIT_UPDATERS: function () { return EDIT_UPDATERS; },
        addSubtask: function () { return addSubtask; },
        addTask: function () { return addTask; },
        awardRatingBonus: function () { return awardRatingBonus; },
        chainHead: function () { return chainHead; },
        chainIn: function () { return chainIn; },
        chainPredecessor: function () { return chainPredecessor; },
        chainPredecessorIn: function () { return chainPredecessorIn; },
        chainSatisfiedIn: function () { return chainSatisfiedIn; },
        chainSatisfiesDependency: function () { return chainSatisfiesDependency; },
        chainSubtask: function () { return chainSubtask; },
        chainTask: function () { return chainTask; },
        chainWouldCycleIn: function () { return chainWouldCycleIn; },
        clawBackReward: function () { return clawBackReward; },
        completeFunTask: function () { return completeFunTask; },
        completeTask: function () { return completeTask; },
        createGroup: function () { return createGroup; },
        deleteGroup: function () { return deleteGroup; },
        deleteSubtask: function () { return deleteSubtask; },
        deleteTask: function () { return deleteTask; },
        deriveDifficulty: function () { return deriveDifficulty; },
        editSubtask: function () { return editSubtask; },
        editTask: function () { return editTask; },
        enableTask: function () { return enableTask; },
        ensureBackupReminder: function () { return ensureBackupReminder; },
        highlightRating: function () { return highlightRating; },
        highlightRatingBreakdown: function () { return highlightRatingBreakdown; },
        highlightTasks: function () { return highlightTasks; },
        maybeAutoWeekReview: function () { return maybeAutoWeekReview; },
        maybeSuggestDifficultyReduction: function () { return maybeSuggestDifficultyReduction; },
        moveTaskIntoGroup: function () { return moveTaskIntoGroup; },
        purgeOldCompletedTasks: function () { return purgeOldCompletedTasks; },
        removeTaskFromGroup: function () { return removeTaskFromGroup; },
        setAutoRemoveCompletedDays: function () { return setAutoRemoveCompletedDays; },
        setDayStartHour: function () { return setDayStartHour; },
        setRoomEnabled: function () { return setRoomEnabled; },
        setUiSheetHeightVh: function () { return setUiSheetHeightVh; },
        sortHighlights: function () { return sortHighlights; },
        startTask: function () { return startTask; },
        subtaskChainSatisfies: function () { return subtaskChainSatisfies; },
        subtaskPredecessor: function () { return subtaskPredecessor; },
        subtasksLockedByChain: function () { return subtasksLockedByChain; },
        toggleSubtask: function () { return toggleSubtask; },
        unchainIn: function () { return unchainIn; },
        unchainSubtask: function () { return unchainSubtask; },
        unchainTask: function () { return unchainTask; },
        uncompleteFunTask: function () { return uncompleteFunTask; },
        uncompleteTask: function () { return uncompleteTask; },
        weekCompletions: function () { return weekCompletions; }
    });
    // docs/native-bridge.js
    function hapticImpact() {
    }
    function hapticNotification() {
    }
    // docs/game-tasks.js
    function normalizeTimeLimit(v) {
        var n = Math.floor(Number(v));
        return Number.isFinite(n) && n > 0 ? n : 0;
    }
    function highlightRatingBreakdown(task, now) {
        if (now === void 0) { now = Date.now(); }
        var steps = [];
        var score = 0;
        var addStep = function (id, label, detail, points) {
            score += points;
            steps.push({ id: id, label: label, detail: detail, points: points });
        };
        if (task.bonus)
            addStep("bonus", "Bonus task", "Random bonus task", 5);
        if (task.deadline !== null) {
            var hoursLeft = (task.deadline - now) / 36e5;
            if (hoursLeft < 0) {
                addStep("deadline", "Deadline urgency", "Overdue \xB7 fixed bonus", 50);
            }
            else if (hoursLeft < 48) {
                var points = Math.round(40 * (1 - hoursLeft / 48));
                addStep("deadline", "Deadline urgency", "".concat(hoursLeft.toFixed(1), " h left \u00B7 40 \u00D7 (1 \u2212 hours / 48), rounded"), points);
            }
        }
        if (task.repeat !== "none" && task.streak > 0) {
            var previousScore = score;
            var streakPoints = 15 + task.streak * 2;
            score = Math.min(50, score + streakPoints);
            steps.push({
                id: "streak",
                label: "Streak (".concat(task.streak, ")"),
                detail: "15 + ".concat(task.streak, " \u00D7 2 = ").concat(streakPoints, "; running total ").concat(previousScore, " \u2192 ").concat(score, " (cap 50)"),
                points: score - previousScore
            });
        }
        if (task.timeLimit && task.startedAt && now - task.startedAt < task.timeLimit * 6e4) {
            addStep("time-limit", "Running time limit", "Currently within the time limit", 30);
        }
        if (task.difficulty === "hard")
            addStep("difficulty", "Hard difficulty", "Fixed difficulty bonus", 10);
        else if (task.difficulty === "medium")
            addStep("difficulty", "Medium difficulty", "Fixed difficulty bonus", 5);
        if (isIgnored(task, now))
            addStep("ignored", "Ignored", "Ignore rule is active", -30);
        var importance = task.importance || 0;
        addStep("importance", "Importance", "".concat(importance, " \u00D7 2"), importance * 2);
        if (task.fun)
            addStep("fun", "Fun task", "Fixed fun-task adjustment", 1);
        return { score: score, steps: steps };
    }
    function highlightRating(task, now) {
        if (now === void 0) { now = Date.now(); }
        return highlightRatingBreakdown(task, now).score;
    }
    function highlightTasks() {
        var e_14, _a;
        var now = Date.now();
        var candidates = state.tasks.filter(function (t) { return !t.done; }).map(function (t) { return ({ task: t, score: highlightRating(t, now), ignored: isIgnored(t, now) }); }).sort(function (a, b) { return b.score - a.score; });
        var pick = function (list) {
            var e_15, _a, e_16, _b;
            var result2 = [];
            var countedChains = /* @__PURE__ */ new Set();
            try {
                for (var list_1 = __values(list), list_1_1 = list_1.next(); !list_1_1.done; list_1_1 = list_1.next()) {
                    var task = list_1_1.value.task;
                    var head = chainHead(state.tasks, task);
                    if (countedChains.has(head.id))
                        continue;
                    countedChains.add(head.id);
                    var chainTasks = [];
                    for (var cur = task; cur && !cur.done; cur = chainPredecessorIn(state.tasks, cur)) {
                        chainTasks.unshift(cur);
                    }
                    try {
                        for (var chainTasks_1 = (e_16 = void 0, __values(chainTasks)), chainTasks_1_1 = chainTasks_1.next(); !chainTasks_1_1.done; chainTasks_1_1 = chainTasks_1.next()) {
                            var t = chainTasks_1_1.value;
                            if (!result2.includes(t))
                                result2.push(t);
                        }
                    }
                    catch (e_16_1) { e_16 = { error: e_16_1 }; }
                    finally {
                        try {
                            if (chainTasks_1_1 && !chainTasks_1_1.done && (_b = chainTasks_1.return)) _b.call(chainTasks_1);
                        }
                        finally { if (e_16) throw e_16.error; }
                    }
                    if (countedChains.size >= HIGHLIGHT_COUNT)
                        break;
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (list_1_1 && !list_1_1.done && (_a = list_1.return)) _a.call(list_1);
                }
                finally { if (e_15) throw e_15.error; }
            }
            return result2;
        };
        var result = pick(candidates.filter(function (c) { return !c.ignored; }));
        if (result.length === 0)
            result = pick(candidates.filter(function (c) { return c.ignored; }));
        try {
            for (var _b = __values(state.tasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var p = _c.value;
                if (p.pinned && !p.done && !result.includes(p))
                    result.push(p);
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_14) throw e_14.error; }
        }
        return result;
    }
    function sortHighlights(tasks, now) {
        if (now === void 0) { now = Date.now(); }
        return __spreadArray([], __read(tasks), false).sort(function (a, b) {
            if (a.pinned !== b.pinned)
                return a.pinned ? -1 : 1;
            var byScore = highlightRating(b, now) - highlightRating(a, now);
            if (byScore !== 0)
                return byScore;
            if (a.createdAt !== b.createdAt)
                return a.createdAt - b.createdAt;
            return a.id - b.id;
        });
    }
    function addTask(title, difficulty, repeat, deadlineInput, importance, fun, timeLimit) {
        if (importance === void 0) { importance = 3; }
        if (fun === void 0) { fun = false; }
        if (timeLimit === void 0) { timeLimit = 0; }
        var isFun = fun === true;
        var isNonTask = isFun;
        var isBonus = !isNonTask && Math.random() < BONUS_TASK_RATE;
        var task = {
            id: state.nextId++,
            title: title,
            importance: Math.min(10, Math.max(0, Math.round(Number(importance) || 0))),
            fun: isFun,
            difficulty: difficulty || null,
            // fun tasks may carry a difficulty (fixed reward stays)
            repeat: isNonTask ? "none" : repeat,
            done: false,
            createdAt: Date.now(),
            completedAt: null,
            streak: 0,
            streakDayKeys: [],
            bonus: isBonus,
            backupReminder: false,
            deadline: isNonTask ? null : deadlineInput ? new Date(deadlineInput).getTime() : null,
            deadlineEnabled: true,
            repeatTime: NaN,
            repeatAfterCompletion: false,
            repeatWeekdays: [1],
            repeatMonthlyWeekday: null,
            repeatMonthlyFirst: false,
            repeatCustomMs: CUSTOM_REPEAT_DEFAULT_MS,
            chainedAfter: 0,
            groupId: null,
            deadlineRule: null,
            resetRule: null,
            ignoreRule: null,
            notifyBeforeMs: null,
            pinned: false,
            streakFreezeKey: null,
            timeLimit: isNonTask ? 0 : normalizeTimeLimit(timeLimit),
            startedAt: 0,
            ratedDifficulty: null,
            difficultySuggested: false,
            completedViaSubtasks: false,
            subtasks: []
        };
        if (isBonus)
            emitToast(ICONS.star + " New bonus task! Extra rewards");
        state.tasks.push(task);
        saveState();
        emitRender();
        return task.id;
    }
    function deriveDifficulty(task) {
        var e_17, _a;
        if (task.subtasks.length === 0)
            return task.difficulty;
        var best = "too_easy";
        try {
            for (var _b = __values(task.subtasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var st = _c.value;
                if (DIFFICULTY_ORDER.indexOf(st.difficulty) > DIFFICULTY_ORDER.indexOf(best)) {
                    best = st.difficulty;
                }
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_17) throw e_17.error; }
        }
        return best;
    }
    function addSubtask(parentId, title, difficulty) {
        var parent = state.tasks.find(function (t) { return t.id === parentId; });
        if (!parent || !title)
            return;
        parent.subtasks.push({
            id: state.nextId++,
            title: title,
            difficulty: difficulty,
            done: false,
            chainedAfter: 0
        });
        parent.difficulty = deriveDifficulty(parent);
        saveState();
        emitRender();
    }
    function editSubtask(parent, subtask, title, difficulty) {
        var t = (title || "").trim();
        if (t)
            subtask.title = t;
        if (difficulty in COIN_REWARD)
            subtask.difficulty = difficulty;
        parent.difficulty = deriveDifficulty(parent);
        saveState();
        emitRender();
    }
    function chainPredecessorIn(siblings, item) {
        if (!item.chainedAfter)
            return null;
        return siblings.find(function (s) { return s.id === item.chainedAfter; }) || null;
    }
    function chainSatisfiedIn(siblings, item) {
        var predecessor = chainPredecessorIn(siblings, item);
        return !predecessor || predecessor.done;
    }
    function chainWouldCycleIn(siblings, item, target) {
        if (target.id === item.id)
            return true;
        var predecessor = chainPredecessorIn(siblings, target);
        if (!predecessor)
            return false;
        return chainWouldCycleIn(siblings, item, predecessor);
    }
    function chainHead(siblings, item) {
        var head = item;
        while (head.chainedAfter) {
            var predecessor = siblings.find(function (s) { return s.id === head.chainedAfter; });
            if (!predecessor)
                break;
            head = predecessor;
        }
        return head;
    }
    function chainIn(siblings, item, targetId, linkEmoji) {
        if (!item)
            return { ok: false, reason: "not chainable" };
        var target = siblings.find(function (s) { return s.id === targetId; });
        if (!target || target.id === item.id)
            return { ok: false, reason: "invalid target" };
        if (item.fun || target.fun) {
            return { ok: false, reason: "fun not chainable" };
        }
        if ((item.groupId || 0) !== (target.groupId || 0)) {
            return { ok: false, reason: "different groups" };
        }
        if (target.chainedAfter === item.id)
            return { ok: false, reason: "would swap" };
        if (chainWouldCycleIn(siblings, item, target))
            return { ok: false, reason: "cycle" };
        item.chainedAfter = target.id;
        saveState();
        emitRender();
        emitToast("".concat(linkEmoji, " \"").concat(item.title, "\" is now chained after \"").concat(target.title, "\""));
        return { ok: true };
    }
    function unchainIn(siblings, item) {
        if (!item.chainedAfter)
            return;
        item.chainedAfter = 0;
        saveState();
        emitRender();
    }
    function subtaskPredecessor(parent, subtask) {
        return chainPredecessorIn(parent.subtasks, subtask);
    }
    function subtaskChainSatisfies(parent, subtask) {
        return chainSatisfiedIn(parent.subtasks, subtask);
    }
    function chainSubtask(parent, subtask, targetId) {
        return chainIn(parent.subtasks, subtask, targetId, ICONS.link);
    }
    function unchainSubtask(parent, subtask) {
        return unchainIn(parent.subtasks, subtask);
    }
    function deleteSubtask(parent, subtaskId) {
        var e_18, _a;
        try {
            for (var _b = __values(parent.subtasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var other = _c.value;
                if (other.chainedAfter === subtaskId)
                    other.chainedAfter = 0;
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_18) throw e_18.error; }
        }
        parent.subtasks = parent.subtasks.filter(function (s) { return s.id !== subtaskId; });
        parent.difficulty = deriveDifficulty(parent);
        saveState();
        emitRender();
    }
    function uncompleteSubtaskCascade(parent, subtask) {
        var e_19, _a, e_20, _b;
        var affected = [subtask];
        var queue = [subtask];
        var seen = /* @__PURE__ */ new Set([subtask.id]);
        while (queue.length) {
            var cur = queue.shift();
            try {
                for (var _c = (e_19 = void 0, __values(parent.subtasks)), _d = _c.next(); !_d.done; _d = _c.next()) {
                    var other = _d.value;
                    if (other.chainedAfter === cur.id && other.done && !seen.has(other.id)) {
                        seen.add(other.id);
                        affected.push(other);
                        queue.push(other);
                    }
                }
            }
            catch (e_19_1) { e_19 = { error: e_19_1 }; }
            finally {
                try {
                    if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                }
                finally { if (e_19) throw e_19.error; }
            }
        }
        try {
            for (var affected_1 = __values(affected), affected_1_1 = affected_1.next(); !affected_1_1.done; affected_1_1 = affected_1.next()) {
                var st = affected_1_1.value;
                clawBackReward(st.reward);
                st.reward = null;
                st.done = false;
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (affected_1_1 && !affected_1_1.done && (_b = affected_1.return)) _b.call(affected_1);
            }
            finally { if (e_20) throw e_20.error; }
        }
        return affected;
    }
    function toggleSubtask(parent, subtask) {
        subtask.done = !subtask.done;
        if (subtask.done) {
            if (subtasksLockedByChain(parent)) {
                subtask.done = false;
                emitToast(ICONS.link + " Finish the chained predecessor task first");
                saveState();
                emitRender();
                return;
            }
            if (!subtaskChainSatisfies(parent, subtask)) {
                subtask.done = false;
                var predecessor = subtaskPredecessor(parent, subtask);
                emitToast("".concat(ICONS.link, " \"").concat(subtask.title, "\" is chained ").concat(ICONS.emDash, " complete \"").concat(predecessor.title, "\" first"));
                saveState();
                emitRender();
                return;
            }
            awardSubtask(subtask);
            if (parent.subtasks.every(function (st) { return st.done; }) && !parent.done) {
                completeTask(parent);
                parent.completedViaSubtasks = true;
            }
        }
        else {
            uncompleteSubtaskCascade(parent, subtask);
            if (parent.done && parent.completedViaSubtasks) {
                uncompleteTask(parent, false);
                parent.completedViaSubtasks = false;
            }
        }
        saveState();
        emitRender();
    }
    function startTask(task) {
        if (task.done || !task.timeLimit)
            return;
        if (task.startedAt && Date.now() - task.startedAt < task.timeLimit * 6e4)
            return;
        task.startedAt = Date.now();
        saveState();
        emitRender();
    }
    function chainPredecessor(task) {
        return chainPredecessorIn(state.tasks, task);
    }
    function chainSatisfiesDependency(task) {
        return chainSatisfiedIn(state.tasks, task);
    }
    function subtasksLockedByChain(task) {
        return Boolean(task.chainedAfter) && !task.done && !chainSatisfiesDependency(task);
    }
    function chainTask(task, targetId) {
        return chainIn(state.tasks, task, targetId, ICONS.brick);
    }
    function unchainTask(task) {
        return unchainIn(state.tasks, task);
    }
    function enableTask(task) {
        if (!task.done)
            return;
        task.done = false;
        task.completedAt = null;
        saveState();
        emitRender();
    }
    function createGroup(title) {
        var group = { id: state.nextId++, title: title || "New group", createdAt: Date.now() };
        state.groups.push(group);
        saveState();
        emitRender();
        return group.id;
    }
    function unlinkTaskChains(task) {
        var e_21, _a;
        task.chainedAfter = 0;
        try {
            for (var _b = __values(state.tasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var other = _c.value;
                if (other.chainedAfter === task.id)
                    other.chainedAfter = 0;
            }
        }
        catch (e_21_1) { e_21 = { error: e_21_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_21) throw e_21.error; }
        }
    }
    function moveTaskIntoGroup(taskId, groupId) {
        var task = state.tasks.find(function (t) { return t.id === taskId; });
        var group = state.groups.find(function (g) { return g.id === groupId; });
        if (!task || !group || task.groupId === groupId)
            return;
        unlinkTaskChains(task);
        task.groupId = groupId;
        saveState();
        emitRender();
    }
    function removeTaskFromGroup(taskId) {
        var task = state.tasks.find(function (t) { return t.id === taskId; });
        if (!task || !task.groupId)
            return;
        unlinkTaskChains(task);
        task.groupId = null;
        saveState();
        emitRender();
    }
    function deleteGroup(groupId, deleteMembers) {
        var e_22, _a;
        if (deleteMembers === void 0) { deleteMembers = false; }
        if (!state.groups.some(function (g) { return g.id === groupId; }))
            return;
        state.groups = state.groups.filter(function (g) { return g.id !== groupId; });
        var memberIds = new Set(state.tasks.filter(function (t) { return t.groupId === groupId; }).map(function (t) { return t.id; }));
        try {
            for (var _b = __values(state.tasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var t = _c.value;
                if (memberIds.has(t.chainedAfter))
                    t.chainedAfter = 0;
                if (t.groupId === groupId && !deleteMembers)
                    t.groupId = null;
            }
        }
        catch (e_22_1) { e_22 = { error: e_22_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_22) throw e_22.error; }
        }
        if (deleteMembers)
            state.tasks = state.tasks.filter(function (t) { return !memberIds.has(t.id); });
        saveState();
        emitRender();
    }
    function completeFunTask(task) {
        task.done = true;
        task.completedAt = Date.now();
        task.reward = { coins: FUN_TASK_COINS, gems: 0, xp: FUN_TASK_XP };
        grantXpAndCoins(FUN_TASK_COINS, 0, FUN_TASK_XP);
        logCompletion(task, task.reward);
        emitToast("".concat(ICONS.party, " +").concat(FUN_TASK_COINS, " ").concat(ICONS.coin));
        announceAchievements(trackAchievement({
            totalCompleted: state.achievements.stats.totalCompleted + 1,
            funCompleted: state.achievements.stats.funCompleted + 1
        }));
        hapticNotification("Success");
        saveState();
        emitRender();
    }
    function completeTask(task) {
        var e_23, _a;
        if (task.fun)
            return completeFunTask(task);
        if (!chainSatisfiesDependency(task)) {
            emitToast("".concat(ICONS.brick, " \"").concat(task.title, "\" is chained ").concat(ICONS.emDash, " complete \"").concat(chainPredecessor(task).title, "\" first"));
            return;
        }
        var reward = computeReward(task);
        task.done = true;
        task.startedAt = 0;
        task.completedAt = Date.now();
        if (task.backupReminder)
            state.backupReminderSnoozedAt = task.completedAt;
        if (task.repeat !== "manual")
            updateStreak(task, task.completedAt);
        if (task.subtasks && task.subtasks.length > 0) {
            try {
                for (var _b = __values(task.subtasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var st = _c.value;
                    if (st.done)
                        continue;
                    st.done = true;
                    awardSubtask(st);
                }
            }
            catch (e_23_1) { e_23 = { error: e_23_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_23) throw e_23.error; }
            }
        }
        var firstBonus = applyFirstTaskBonus();
        if (firstBonus) {
            reward.coins += firstBonus.coins;
            reward.gems += firstBonus.gems;
        }
        var chestEarned = Boolean(firstBonus) && itemIsOwned(CHEST_ITEM_ID);
        var chestId = chestEarned ? earnChest() : null;
        var leveledUp = grantXpAndCoins(reward.coins, reward.gems, reward.xp);
        state.dailyCompleted += 1;
        state.weeklyCompleted += 1;
        var milestones = grantMilestones();
        trackDailyGoal();
        task.reward = {
            coins: reward.coins,
            gems: reward.gems,
            xp: reward.xp,
            chestEarned: chestEarned,
            chestId: chestId,
            firstTaskDay: firstBonus ? firstBonus.streak : 0,
            timeBonus: reward.timeBonus || 0
        };
        announceAchievements(trackAchievement(achievementProgressFromCompletion(task, task.completedAt)));
        if (leveledUp)
            announceLevelUp();
        if (milestones.weeklyReward > 0) {
            emitToast("".concat(ICONS.trophy, " Weekly goal reached! +").concat(WEEKLY_GOAL_REWARD, " ").concat(ICONS.coin));
        }
        else if (milestones.dailyReward > 0) {
            emitToast("".concat(ICONS.party, " Daily goal reached! +").concat(GOAL_REWARD, " ").concat(ICONS.coin));
        }
        emitToast(buildRewardMessage(task, reward, firstBonus));
        logCompletion(task, reward);
        if (chestEarned)
            emitToast(ICONS.chest + " Chest earned! Opens in 12h");
        maybeStartBoost();
        emitPromptDifficultyRating(task);
        maybeSuggestDifficultyReduction(task);
        hapticNotification("Success");
        if (leveledUp)
            hapticImpact("Heavy");
        saveState();
        emitRender();
    }
    function awardRatingBonus(task) {
        var base = task.reward;
        if (!base)
            return null;
        var bonus = {
            coins: Math.round((base.coins || 0) * RATING_BONUS_RATE),
            gems: Math.round((base.gems || 0) * RATING_BONUS_RATE),
            xp: Math.round((base.xp || 0) * RATING_BONUS_RATE)
        };
        if (!bonus.coins && !bonus.gems && !bonus.xp)
            return null;
        var leveledUp = grantXpAndCoins(bonus.coins, bonus.gems, bonus.xp);
        base.coins = (base.coins || 0) + bonus.coins;
        base.gems = (base.gems || 0) + bonus.gems;
        base.xp = (base.xp || 0) + bonus.xp;
        if (leveledUp)
            announceLevelUp();
        return bonus;
    }
    var COMPLETION_LOG_MAX = 500;
    function logCompletion(task, reward) {
        var _a;
        var at = task.completedAt || Date.now();
        state.completionLog.push({
            title: task.title,
            difficulty: (_a = task.difficulty) !== null && _a !== void 0 ? _a : null,
            coins: reward && reward.coins ? reward.coins : 0,
            gems: reward && reward.gems ? reward.gems : 0,
            xp: reward && reward.xp ? reward.xp : 0,
            completedAt: at,
            weekKey: isoWeekKey(at)
        });
        if (state.completionLog.length > COMPLETION_LOG_MAX) {
            state.completionLog.splice(0, state.completionLog.length - COMPLETION_LOG_MAX);
        }
    }
    function weekCompletions(now) {
        if (now === void 0) { now = Date.now(); }
        var wk = isoWeekKey(now);
        return (state.completionLog || []).filter(function (e) { return e.weekKey === wk; }).sort(function (a, b) { return (a.completedAt || 0) - (b.completedAt || 0); });
    }
    function maybeAutoWeekReview(now) {
        if (now === void 0) { now = Date.now(); }
        if (new Date(now).getDay() !== 0)
            return false;
        var wk = isoWeekKey(now);
        if (state.lastWeekReviewKey === wk)
            return false;
        state.lastWeekReviewKey = wk;
        saveState();
        return true;
    }
    function clawBackReward(reward) {
        if (!reward)
            return;
        state.coins = Math.max(0, state.coins - reward.coins);
        state.gems = Math.max(0, state.gems - reward.gems);
        state.xp = Math.max(0, state.xp - reward.xp);
        if (reward.chestEarned) {
            var idx = -1;
            if (reward.chestId !== void 0 && reward.chestId !== null) {
                idx = state.chests.findIndex(function (c) { return c.id === reward.chestId; });
            }
            if (idx < 0)
                idx = state.chests.findIndex(function (c) { return !c.opened; });
            if (idx >= 0)
                state.chests.splice(idx, 1);
        }
    }
    function removeCompletionLogEntry(task) {
        var at = task.completedAt;
        if (!at || !Array.isArray(state.completionLog))
            return;
        for (var i = state.completionLog.length - 1; i >= 0; i--) {
            var e = state.completionLog[i];
            if (e.completedAt === at && e.title === task.title) {
                state.completionLog.splice(i, 1);
                return;
            }
        }
    }
    function uncompleteFunTask(task) {
        task.done = false;
        removeCompletionLogEntry(task);
        task.completedAt = null;
        clawBackReward(task.reward);
        task.reward = null;
        saveState();
        emitRender();
    }
    function uncompleteOneTask(task) {
        task.done = false;
        task.startedAt = 0;
        removeCompletionLogEntry(task);
        var key = task.completedAt ? repeatKey(task, task.completedAt) : null;
        if (key && task.streakDayKeys.includes(key)) {
            task.streakDayKeys.pop();
            task.streak = Math.max(0, task.streak - 1);
        }
        task.completedAt = null;
        task.streakFreezeKey = null;
        state.dailyCompleted = Math.max(0, state.dailyCompleted - 1);
        state.weeklyCompleted = Math.max(0, state.weeklyCompleted - 1);
        if (task.reward && task.reward.firstTaskDay > 0) {
            state.firstTaskStreak = Math.max(0, task.reward.firstTaskDay - 1);
            state.lastFirstTaskDayKey = null;
        }
        clawBackReward(task.reward);
        task.reward = null;
    }
    function chainedSuccessorsOf(task) {
        var e_24, _a;
        var out = [];
        var queue = [task];
        var seen = /* @__PURE__ */ new Set([task.id]);
        while (queue.length) {
            var cur = queue.shift();
            try {
                for (var _b = (e_24 = void 0, __values(state.tasks)), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var other = _c.value;
                    if (other.chainedAfter === cur.id && other.done && !seen.has(other.id)) {
                        seen.add(other.id);
                        out.push(other);
                        queue.push(other);
                    }
                }
            }
            catch (e_24_1) { e_24 = { error: e_24_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_24) throw e_24.error; }
            }
        }
        return out;
    }
    function uncompleteTask(task, cascadeSubtasks) {
        var e_25, _a, e_26, _b;
        if (cascadeSubtasks === void 0) { cascadeSubtasks = true; }
        if (task.fun)
            return uncompleteFunTask(task);
        if (cascadeSubtasks && task.subtasks && task.subtasks.length > 0) {
            try {
                for (var _c = __values(task.subtasks), _d = _c.next(); !_d.done; _d = _c.next()) {
                    var st = _d.value;
                    if (!st.done)
                        continue;
                    clawBackReward(st.reward);
                    st.reward = null;
                    st.done = false;
                }
            }
            catch (e_25_1) { e_25 = { error: e_25_1 }; }
            finally {
                try {
                    if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                }
                finally { if (e_25) throw e_25.error; }
            }
            task.completedViaSubtasks = false;
        }
        try {
            for (var _e = __values(__spreadArray([task], __read(chainedSuccessorsOf(task)), false)), _f = _e.next(); !_f.done; _f = _e.next()) {
                var t = _f.value;
                uncompleteOneTask(t);
            }
        }
        catch (e_26_1) { e_26 = { error: e_26_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
            }
            finally { if (e_26) throw e_26.error; }
        }
        clawBackMilestone(reachedGoalCount(state.dailyCompleted), "lastDailyMilestone", GOAL_REWARD);
        clawBackMilestone(reachedWeeklyGoalCount(state.weeklyCompleted), "lastWeeklyMilestone", WEEKLY_GOAL_REWARD);
        saveState();
        emitRender();
    }
    function deleteTask(id) {
        var e_27, _a;
        var deleted = state.tasks.find(function (t) { return t.id === id; });
        if (!deleted)
            return;
        if (deleted.backupReminder)
            state.backupReminderSnoozedAt = Date.now();
        var removedIds = /* @__PURE__ */ new Set([id]);
        try {
            for (var _b = __values(state.tasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var other = _c.value;
                if (removedIds.has(other.chainedAfter))
                    other.chainedAfter = 0;
            }
        }
        catch (e_27_1) { e_27 = { error: e_27_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_27) throw e_27.error; }
        }
        state.tasks = state.tasks.filter(function (t) { return !removedIds.has(t.id); });
        saveState();
        emitRender();
    }
    function setDayStartHour(hour) {
        state.dayStartHour = Math.min(23, Math.max(0, Math.floor(hour)));
        saveState();
        emitRender();
    }
    function setUiSheetHeightVh(vh) {
        state.uiSheetHeightVh = Math.min(95, Math.max(0, vh));
        saveState();
    }
    function setRoomEnabled(enabled) {
        state.roomEnabled = !!enabled;
        saveState();
    }
    function setAutoRemoveCompletedDays(days) {
        state.autoRemoveCompletedDays = Math.max(0, Math.floor(Number(days) || 0));
        saveState();
        purgeOldCompletedTasks();
    }
    function normalizeTaskTitle(t) {
        return String(t || "").trim().toLowerCase().replace(/\s+/g, " ");
    }
    function ensureBackupReminder(now) {
        if (now === void 0) { now = Date.now(); }
        var lastExport = state.lastExportAt > 0 ? state.lastExportAt : state.createdAt || now;
        if (now - lastExport < BACKUP_REMINDER_MS)
            return false;
        if (state.backupReminderSnoozedAt > 0 && now - state.backupReminderSnoozedAt < BACKUP_REMINDER_MS)
            return false;
        var exists = state.tasks.some(function (t) { return !t.done && normalizeTaskTitle(t.title) === BACKUP_TASK_TITLE; });
        if (exists)
            return false;
        var id = addTask(BACKUP_TASK_TITLE, "easy", "none", null, 3, false, 0);
        var task = state.tasks.find(function (t) { return t.id === id; });
        if (task) {
            task.backupReminder = true;
            saveState();
        }
        return true;
    }
    function purgeOldCompletedTasks() {
        var e_28, _a;
        var days = state.autoRemoveCompletedDays | 0;
        if (days <= 0)
            return;
        var cutoff = Date.now() - days * 864e5;
        var removed = state.tasks.filter(function (t) { return t.done && t.completedAt && t.repeat === "none" && !t.fun && t.completedAt <= cutoff; });
        if (!removed.length)
            return;
        var removedIds = new Set(removed.map(function (t) { return t.id; }));
        try {
            for (var _b = __values(state.tasks), _c = _b.next(); !_c.done; _c = _b.next()) {
                var other = _c.value;
                if (removedIds.has(other.chainedAfter))
                    other.chainedAfter = 0;
                if (other.groupId && removedIds.has(other.groupId))
                    other.groupId = null;
            }
        }
        catch (e_28_1) { e_28 = { error: e_28_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_28) throw e_28.error; }
        }
        state.tasks = state.tasks.filter(function (t) { return !removedIds.has(t.id); });
        emitToast("".concat(ICONS.trash, " Removed ").concat(removed.length, " completed task").concat(removed.length === 1 ? "" : "s", " older than ").concat(days, " days"));
        saveState();
        emitRender();
    }
    function maybeSuggestDifficultyReduction(task) {
        if (task.difficultySuggested)
            return;
        if (task.streak < DIFFICULTY_SUGGESTION_STREAK)
            return;
        if (task.ratedDifficulty === "harder")
            return;
        task.difficultySuggested = true;
        var order = Object.keys(COIN_REWARD);
        var idx = order.indexOf(task.difficulty);
        if (idx <= 0)
            return;
        emitToast("".concat(ICONS.bulb, " \"").concat(task.title, "\" is going strong (").concat(ICONS.fire, " ").concat(task.streak, "). Consider lowering its difficulty."));
    }
    var EDIT_UPDATERS = {
        title: function (task, v) {
            var t = String(v).trim();
            if (t)
                task.title = t;
        },
        importance: function (task, v) {
            var n = Math.round(Number(v));
            task.importance = Number.isFinite(n) ? Math.min(10, Math.max(0, n)) : 0;
        },
        fun: function (task, v) {
            task.fun = v === true;
        },
        difficulty: function (task, v) {
            if (v in COIN_REWARD && task.subtasks.length === 0)
                task.difficulty = v;
        },
        repeat: function (task, v) {
            if (!REPEAT_VALUES.includes(v))
                return;
            task.repeat = v;
            if (v === "none" || v === "manual") {
                task.streak = 0;
                task.streakDayKeys = [];
            }
            if (v === "manual") {
                task.deadline = null;
                task.deadlineRule = null;
                task.resetRule = null;
                task.ignoreRule = null;
            }
        },
        deadline: function (task, v) {
            task.deadline = v ? new Date(v).getTime() : null;
        },
        deadlineRule: function (task, v) {
            task.deadlineRule = normalizeRule(v, { allowOffset: true });
        },
        resetRule: function (task, v) {
            task.resetRule = normalizeRule(v, { allowOffset: true });
        },
        ignoreRule: function (task, v) {
            task.ignoreRule = normalizeRule(v, { allowOffset: false });
        },
        notifyBeforeMs: function (task, v) {
            task.notifyBeforeMs = normalizeNotifyBefore(v);
        },
        repeatAfterCompletion: function (task, v) {
            task.repeatAfterCompletion = v === true;
        },
        repeatWeekdays: function (task, v) {
            task.repeatWeekdays = clampWeekdays(v);
        },
        repeatMonthlyWeekday: function (task, v) {
            task.repeatMonthlyWeekday = v === null ? null : Math.min(6, Math.max(0, Math.floor(v)));
        },
        repeatMonthlyFirst: function (task, v) {
            task.repeatMonthlyFirst = v === true;
        },
        repeatCustomMs: function (task, v) {
            task.repeatCustomMs = Math.max(6e4, Math.floor(v));
        },
        timeLimit: function (task, v) {
            task.timeLimit = normalizeTimeLimit(v);
        },
        pinned: function (task, v) {
            task.pinned = v === true;
        },
        repeatTime: function (task, v) {
            task.repeatTime = Number.isFinite(v) ? Math.min(1439, Math.max(0, Math.floor(v))) : NaN;
        },
        deadlineEnabled: function (task, v) {
            task.deadlineEnabled = v !== false;
        }
    };
    function editTask(id, updates) {
        var e_29, _a;
        var task = state.tasks.find(function (t) { return t.id === id; });
        if (!task)
            return;
        try {
            for (var _b = __values(Object.keys(EDIT_UPDATERS)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var key = _c.value;
                if (updates[key] !== void 0)
                    EDIT_UPDATERS[key](task, updates[key]);
            }
        }
        catch (e_29_1) { e_29 = { error: e_29_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_29) throw e_29.error; }
        }
        task.startedAt = 0;
        if (task.repeat !== "none" && !task.done) {
            var next = nextDeadlineFor(task, Date.now());
            if (next !== null && next !== Infinity)
                task.deadline = next;
        }
        saveState();
        emitRender();
    }
    // docs/game-shop.js
    var game_shop_exports = {};
    __export(game_shop_exports, {
        buyIceAge: function () { return buyIceAge; },
        buyStreakFreeze: function () { return buyStreakFreeze; },
        defaultPlaceItem: function () { return defaultPlaceItem; },
        itemIsUnlockable: function () { return itemIsUnlockable; },
        itemPlacement: function () { return itemPlacement; },
        moveRoomItem: function () { return moveRoomItem; },
        purchaseItem: function () { return purchaseItem; },
        shopItemById: function () { return shopItemById; }
    });
    function shopItemById(id) {
        return SHOP_ITEMS.find(function (it) { return it.id === id; }) || null;
    }
    function buyStreakFreeze() {
        if (state.gems < STREAK_FREEZE_GEM_COST)
            return { ok: false, reason: "gems" };
        state.gems -= STREAK_FREEZE_GEM_COST;
        state.streakFreezes += 1;
        emitToast("".concat(ICONS.flag, " Streak freeze bought ").concat(ICONS.emDash, " ").concat(state.streakFreezes, " available"));
        saveState();
        emitRender();
        return { ok: true };
    }
    function buyIceAge(optionIndex) {
        var option = ICE_AGE_OPTIONS[optionIndex];
        if (!option)
            return { ok: false, reason: "unknown" };
        if (state.iceAgeUntil > Date.now())
            return { ok: false, reason: "active" };
        if (state.gems < option.gems)
            return { ok: false, reason: "gems" };
        state.gems -= option.gems;
        state.iceAgeUntil = Date.now() + option.hours * 36e5;
        emitToast("".concat(ICONS.snowflake, " Ice age started ").concat(ICONS.emDash, " all streaks protected for ").concat(option.hours, "h"));
        saveState();
        emitRender();
        return { ok: true };
    }
    function itemIsUnlockable(item) {
        return levelFromXp(state.xp) >= item.minLevel;
    }
    function purchaseItem(id) {
        var item = shopItemById(id);
        if (!item)
            return { ok: false, reason: "unknown" };
        if (itemIsOwned(id))
            return { ok: false, reason: "owned" };
        if (!itemIsUnlockable(item))
            return { ok: false, reason: "level" };
        if (state.coins < item.costCoins)
            return { ok: false, reason: "coins" };
        if (state.gems < item.costGems)
            return { ok: false, reason: "gems" };
        state.coins -= item.costCoins;
        state.gems -= item.costGems;
        state.ownedItems.push(id);
        state.achievements.stats.coinsSpent += item.costCoins;
        state.achievements.stats.itemsBought += 1;
        defaultPlaceItem(id);
        if (id === CHEST_ITEM_ID)
            earnChest(CHEST_PURCHASE_OPEN_MS);
        announceAchievements(trackAchievement({}));
        saveState();
        return { ok: true };
    }
    function itemPlacement(itemId) {
        return state.placedItems.find(function (p) { return p.itemId === itemId; }) || null;
    }
    function defaultPlaceItem(id) {
        if (itemPlacement(id))
            return;
        state.placedItems.push(normalizePlaced(id, null));
    }
    function moveRoomItem(itemId, layout) {
        if (!itemPlacement(itemId))
            return { ok: false, reason: "not owned" };
        state.placedItems = state.placedItems.map(function (p) {
            var spot = layout[p.itemId];
            if (!spot || !p.spot && p.itemId !== itemId && ITEMS[p.itemId].spots.includes(spot))
                return p;
            return normalizePlaced(p.itemId, spot);
        });
        announceAchievements(trackAchievement({ itemMoves: state.achievements.stats.itemMoves + 1 }));
        saveState();
        return { ok: true };
    }
    // docs/game-notifications.js
    var game_notifications_exports = {};
    __export(game_notifications_exports, {
        NOTIFY_GRACE_MS: function () { return NOTIFY_GRACE_MS; },
        checkNotifications: function () { return checkNotifications; },
        hasActiveDeadline: function () { return hasActiveDeadline; },
        isNotificationRelevant: function () { return isNotificationRelevant; },
        nextNotification: function () { return nextNotification; },
        notificationProblem: function () { return notificationProblem; },
        upcomingNotifications: function () { return upcomingNotifications; }
    });
    var NOTIFY_GRACE_MS = 15 * 6e4;
    var MAX_CYCLES = 200;
    function nextResetAt(task, fromMs) {
        var at = task.resetRule ? nextRuleOccurrence(task.resetRule, fromMs) : nextOccurrence(task, fromMs);
        return at !== null && Number.isFinite(at) ? at : null;
    }
    function walkDeadlines(task, now, visit) {
        var repeats = task.repeat !== "none" && task.repeat !== "manual";
        var from = 0;
        var deadline = task.deadline;
        var open = __assign(__assign({}, task), { completedAt: null });
        var roll = function (resetAt, cycle) {
            var base = cycle < MAX_CYCLES ? resetAt : Math.max(resetAt, now);
            var next = nextDeadlineFor(open, base);
            from = resetAt;
            deadline = Number.isFinite(next) ? next : null;
        };
        if (task.done) {
            var resetAt = repeats && task.completedAt !== null ? nextResetAt(task, task.completedAt) : null;
            if (resetAt === null)
                return;
            roll(resetAt, 0);
        }
        for (var cycle = 1; deadline && cycle <= MAX_CYCLES + 2; cycle++) {
            var until = repeats ? nextResetAt(task, deadline) : null;
            if (visit({ deadline: deadline, from: from, until: until !== null && until !== void 0 ? until : Infinity }))
                return;
            if (until === null)
                return;
            roll(until, cycle);
        }
    }
    function hasActiveDeadline(task) {
        return Boolean(task.deadline) && (task.deadlineEnabled !== false || task.repeat === "none");
    }
    function wantsNotification(task) {
        return Number.isFinite(task.notifyBeforeMs) && hasActiveDeadline(task);
    }
    function nextNotification(task, now) {
        if (now === void 0) { now = Date.now(); }
        if (!wantsNotification(task))
            return null;
        var found = null;
        walkDeadlines(task, now, function (_a) {
            var deadline = _a.deadline, from = _a.from;
            var fireAt = Math.max(deadline - task.notifyBeforeMs, from);
            if (fireAt <= now || isIgnored(task, fireAt))
                return false;
            found = { taskId: task.id, title: task.title, deadline: deadline, fireAt: fireAt };
            return true;
        });
        return found;
    }
    function upcomingNotifications(now) {
        if (now === void 0) { now = Date.now(); }
        return state.tasks.map(function (t) { return nextNotification(t, now); }).filter(Boolean);
    }
    function isNotificationRelevant(taskId, deadline, now) {
        if (now === void 0) { now = Date.now(); }
        var task = state.tasks.find(function (t) { return t.id === taskId; });
        if (!task || !wantsNotification(task))
            return false;
        if (deadline - task.notifyBeforeMs > now || now > deadline + NOTIFY_GRACE_MS)
            return false;
        if (isIgnored(task, now))
            return false;
        var relevant = false;
        walkDeadlines(task, now, function (d) {
            if (d.from > now)
                return true;
            relevant = d.deadline === deadline;
            return relevant || d.until > now;
        });
        return relevant;
    }
    function checkNotifications(due, now) {
        if (now === void 0) { now = Date.now(); }
        var show = due.filter(function (n) { return isNotificationRelevant(n.taskId, n.deadline, now); }).map(function (n) { return (__assign(__assign({}, n), { title: state.tasks.find(function (t) { return t.id === n.taskId; }).title })); });
        return { show: show, upcoming: upcomingNotifications(now) };
    }
    function notificationProblem(task, now) {
        if (now === void 0) { now = Date.now(); }
        if (task.done || !Number.isFinite(task.notifyBeforeMs))
            return null;
        if (!hasActiveDeadline(task))
            return "no-deadline";
        return task.deadline - task.notifyBeforeMs <= now ? "past" : null;
    }
    // docs/game.js
    var Game = __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({}, game_constants_exports), game_state_exports), game_schedule_exports), game_progression_exports), game_rewards_exports), game_tasks_exports), game_shop_exports), game_rules_exports), game_notifications_exports);
    window.Game = Game;
    return __toCommonJS(game_exports);
})();
