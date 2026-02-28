/**
 * MyGreeter 测试套件
 * 
 * 测试 MyGreeter 类的功能：
 * - 实例化测试
 * - greeting 方法基本功能测试
 * - 不同时间段的返回值测试
 * - 边界条件测试
 * 
 * @author DS-Recruit Team
 * @version 1.0.0
 * @date 2026-02-27
 */
/**
 * bob@Mac js % npm test

> recruit-js@1.0.0 test
> jest

 PASS  tests/MyGreeter.test.js
  MyGreeter
    ✓ init
    ✓ greeting 返回非空字符串
    ✓ greeting 返回有效消息 (1 ms)
    不同时间段的 greeting
      ✓ 6AM 到 12PM 返回 "Good morning"
      ✓ 12PM 到 6PM 返回 "Good afternoon"
      ✓ 6PM 到 6AM 返回 "Good evening"
    边界条件测试
      ✓ 6AM 返回 "Good morning"
      ✓ 11:59:59AM 返回 "Good morning"
      ✓ 12PM 返回 "Good afternoon"
      ✓ 5:59:59PM 返回 "Good afternoon"
      ✓ 6PM 返回 "Good evening"
      ✓ 5:59:59AM 返回 "Good evening"
      ✓ 午夜 0AM 返回 "Good evening" (1 ms)

Test Suites: 1 passed, 1 total
Tests:       13 passed, 13 total
Snapshots:   0 total
Time:        0.117 s, estimated 1 s
Ran all test suites.
 */
const MyGreeter = require('../src/MyGreeter');

// 保存原始 Date
const OriginalDate = Date;

describe('MyGreeter', () => {

    beforeEach(() => {
        greeter = new MyGreeter();
                    // Mock Date 返回特定小时
            global.Date = class extends OriginalDate {
                constructor(...args) {
                    if (args.length === 0) {
                        return new OriginalDate('2026-02-27T08:00:00'); // 默认 8 AM
                    }
                    return new OriginalDate(...args);
                }
                static now() {
                    return new OriginalDate('2026-02-27T08:00:00').getTime();
                }
            };
    });

    let greeter;

    test('init', () => {
        expect(greeter).toBeInstanceOf(MyGreeter);
    });

    test('greeting 返回非空字符串', () => {
        expect(greeter.greeting().length).toBeGreaterThan(0);
    });

    test('greeting 返回有效消息', () => {
        const validMessages = ['Good morning', 'Good afternoon', 'Good evening'];
        expect(validMessages).toContain(greeter.greeting());
    });

    // 测试不同时间段
    describe('不同时间段的 greeting', () => {
        test('6AM 到 12PM 返回 "Good morning"', () => {
            const mockDate = new OriginalDate('2026-02-27T08:00:00'); // 8 AM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good morning');
        });

        test('12PM 到 6PM 返回 "Good afternoon"', () => {
            const mockDate = new OriginalDate('2026-02-27T14:00:00'); // 2 PM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good afternoon');
        });

        test('6PM 到 6AM 返回 "Good evening"', () => {
            const mockDate = new OriginalDate('2026-02-27T20:00:00'); // 8 PM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good evening');
        });
    });

    // 边界条件测试
    describe('边界条件测试', () => {

        test('6AM 返回 "Good morning"', () => {
            const mockDate = new OriginalDate('2026-02-27T06:00:00'); // 6 AM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good morning');
        });

        test('11:59:59AM 返回 "Good morning"', () => {
            const mockDate = new OriginalDate('2026-02-27T11:59:59'); // 11:59:59 AM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good morning');
        });

        test('12PM 返回 "Good afternoon"', () => {
            const mockDate = new OriginalDate('2026-02-27T12:00:00'); // 12 PM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good afternoon');
        });

        test('5:59:59PM 返回 "Good afternoon"', () => {
            const mockDate = new OriginalDate('2026-02-27T17:59:59'); // 5:59 PM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good afternoon');
        });

        test('6PM 返回 "Good evening"', () => {
            const mockDate = new OriginalDate('2026-02-27T18:00:00'); // 6 PM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good evening');
        });

        test('5:59:59AM 返回 "Good evening"', () => {
            const mockDate = new OriginalDate('2026-02-27T05:59:59'); // 5:59 AM
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good evening');
        });

        test('午夜 0AM 返回 "Good evening"', () => {
            const mockDate = new OriginalDate('2026-02-27T00:00:00'); // 午夜
            jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
            const greeter = new MyGreeter();
            expect(greeter.greeting()).toBe('Good evening');
        });
    });
});
