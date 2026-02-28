/**
 * MyGreeter - 根据时间返回问候语的类
 * 
 * 根据当前时间返回适当的问候语：
 * - 6AM - 12PM: "Good morning"
 * - 12PM - 6PM: "Good afternoon"
 * - 6PM - 6AM (次日): "Good evening"
 * 
 * @author DS-Recruit Team
 * @version 1.0.0
 * @date 2026-02-27
 */

class MyGreeter {
    /**
     * Returns a greeting message based on the current time of day.
     * - 6AM to 12PM: "Good morning"
     * - 12PM to 6PM: "Good afternoon"
     * - 6PM to 6AM (next day): "Good evening"
     * @returns {string} The appropriate greeting message
     */
    greeting() {
        const hour = new Date().getHours();

        // 6AM (6) to before 12PM (12) -> morning
        if (hour >= 6 && hour < 12) {
            return "Good morning";
        }
        // 12PM (12) to before 6PM (18) -> afternoon
        if (hour >= 12 && hour < 18) {
            return "Good afternoon";
        }
        // Others -> evening
        return "Good evening";
    }
}

module.exports = MyGreeter;
