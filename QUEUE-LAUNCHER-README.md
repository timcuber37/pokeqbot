# Queue Launcher

Automatically launch a website at a precise time to instantly join an online queue. Features millisecond-precision timing to give you the best chance of being first in line.

## Features

- **Millisecond precision**: Uses a busy-wait loop for the final 100ms to ensure exact timing
- **Flexible time formats**: Supports both full ISO 8601 datetime and simple time formats
- **Live countdown**: Shows real-time countdown to launch
- **Precision reporting**: Tells you exactly how accurate the launch was

## Installation

1. Install Node.js if you haven't already (download from [nodejs.org](https://nodejs.org/))

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Basic Usage

```bash
node queue-launcher.js <target-time> <url>
```

### Examples

**Launch at a specific time today (or tomorrow if time has passed):**
```bash
node queue-launcher.js "10:00:00.000" "https://tickets.example.com"
```

**Launch at a specific date and time:**
```bash
node queue-launcher.js "2026-02-04T15:30:00.000" "https://store.example.com/drop"
```

**Launch in 5 seconds (for testing):**
```bash
node queue-launcher.js "HH:MM:SS.mmm" "https://example.com"
```
(Replace HH:MM:SS.mmm with current time + 5 seconds)

## Time Format

You can specify time in two ways:

1. **Simple time format**: `HH:MM:SS.mmm` (uses today's date, or tomorrow if time has passed)
   - Example: `"14:30:00.000"` = 2:30 PM with 0 milliseconds
   - Milliseconds are optional: `"14:30:00"` defaults to .000

2. **Full ISO 8601 format**: `YYYY-MM-DDTHH:MM:SS.mmm`
   - Example: `"2026-02-04T14:30:00.500"` = Feb 4, 2026 at 2:30 PM and 500ms

## Tips for Best Results

1. **Start early**: Launch the script at least 10-30 seconds before your target time to ensure everything is ready

2. **Close unnecessary programs**: Reduce system load for more consistent timing

3. **Test first**: Run a test with a near-future time to verify everything works

4. **Account for page load**: The browser opens at the precise time, but the page still needs to load. Consider:
   - Using a fast internet connection
   - Having the site already cached (visit it beforehand)
   - Being on the same server/region as the queue

5. **Check your system clock**: Make sure your computer's time is accurate
   ```bash
   # On Windows, sync time:
   w32tm /resync
   ```

## Example Session

```
$ node queue-launcher.js "10:00:00.000" "https://tickets.example.com"
Queue Launcher starting...
Target URL: https://tickets.example.com
Target Time: 2026-02-04T10:00:00.000Z
Local Time: 2/4/2026, 10:00:00 AM

Waiting 45.234 seconds until launch...
Press Ctrl+C to cancel

Time remaining: 23.156s


🚀 LAUNCHING NOW!
Actual launch time: 2026-02-04T10:00:00.002Z
Precision: +2ms
✓ Browser opened successfully
```

## Troubleshooting

**"Target time is in the past" error:**
- If using simple time format (HH:MM:SS), and the time has passed today, it will try tomorrow. Use full ISO format for specific dates.

**Browser doesn't open:**
- Ensure you have a default browser set in Windows
- Try running with administrator privileges

**Poor timing precision (>50ms off):**
- Close resource-intensive programs
- Ensure Node.js isn't throttled by antivirus
- On Windows, consider running with high priority:
  ```bash
  start /high node queue-launcher.js "10:00:00.000" "https://example.com"
  ```

## Advanced: Even Better Precision

For the absolute best precision, you can:

1. **Pre-load the browser**: Have the browser already open to reduce launch delay
2. **Use browser automation**: Switch to Puppeteer to control an already-open browser tab (requires modifying the script)
3. **Minimize system load**: Disable background updates, close other apps

## How It Works

1. Parses your target time
2. Calculates milliseconds until target
3. Uses `setTimeout` to wait for bulk of the time
4. In the final 100ms, uses a busy-wait loop for maximum precision
5. Opens the URL in your default browser at the exact moment
6. Reports actual timing precision

The busy-wait loop sacrifices some CPU efficiency for timing accuracy, but only for the final 100ms, making the overall performance impact minimal.

## License

MIT
