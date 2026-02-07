#!/usr/bin/env node

// Configuration
const TARGET_URL = process.env.URL || process.argv[3];
const TARGET_TIME = process.argv[2];

if (!TARGET_TIME || !TARGET_URL) {
  console.log('Usage: node queue-launcher.js <target-time> <url>');
  console.log('');
  console.log('Examples:');
  console.log('  node queue-launcher.js "2026-02-04T10:00:00.000" "https://example.com"');
  console.log('  node queue-launcher.js "10:00:00.000" "https://example.com"  (uses today\'s date)');
  console.log('  node queue-launcher.js "10:00:00" "https://example.com"  (milliseconds default to 0)');
  console.log('');
  console.log('Time format: HH:MM:SS.mmm or full ISO 8601 datetime');
  process.exit(1);
}

// Parse target time
function parseTargetTime(timeStr) {
  let targetDate;

  // Check if it's just a time (HH:MM:SS or HH:MM:SS.mmm)
  if (/^\d{1,2}:\d{2}:\d{2}(\.\d{3})?$/.test(timeStr)) {
    const now = new Date();
    const [time, ms = '000'] = timeStr.split('.');
    const [hours, minutes, seconds] = time.split(':').map(Number);

    targetDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes,
      seconds,
      Number(ms)
    );

    // If the time has already passed today, assume tomorrow
    if (targetDate <= now) {
      targetDate.setDate(targetDate.getDate() + 1);
    }
  } else {
    // Assume full ISO 8601 datetime
    targetDate = new Date(timeStr);
  }

  if (isNaN(targetDate.getTime())) {
    throw new Error('Invalid time format');
  }

  return targetDate;
}

// Main execution
async function main() {
  // Dynamically import the open module (ESM)
  const open = (await import('open')).default;

  console.log('Queue Launcher starting...');
  console.log('Target URL:', TARGET_URL);

  const targetTime = parseTargetTime(TARGET_TIME);
  console.log('Target Time:', targetTime.toISOString());
  console.log('Local Time:', targetTime.toLocaleString());

  const now = Date.now();
  const targetMs = targetTime.getTime();
  const msUntilTarget = targetMs - now;

  if (msUntilTarget < 0) {
    console.error('Error: Target time is in the past!');
    process.exit(1);
  }

  console.log(`\nWaiting ${(msUntilTarget / 1000).toFixed(3)} seconds until launch...`);
  console.log('Press Ctrl+C to cancel\n');

  // Countdown display
  const countdownInterval = setInterval(() => {
    const remaining = targetMs - Date.now();
    if (remaining > 0) {
      process.stdout.write(`\rTime remaining: ${(remaining / 1000).toFixed(3)}s `);
    }
  }, 100);

  // Use setTimeout for bulk waiting (if more than 100ms away)
  if (msUntilTarget > 100) {
    await new Promise(resolve => setTimeout(resolve, msUntilTarget - 100));
  }

  // Precise busy-wait for the final milliseconds
  while (Date.now() < targetMs) {
    // Tight loop for maximum precision
  }

  clearInterval(countdownInterval);

  const actualLaunchTime = Date.now();
  const precision = actualLaunchTime - targetMs;

  console.log('\n\n🚀 LAUNCHING NOW!');
  console.log('Actual launch time:', new Date(actualLaunchTime).toISOString());
  console.log(`Precision: ${precision >= 0 ? '+' : ''}${precision}ms`);

  // Open the URL
  try {
    await open(TARGET_URL);
    console.log('✓ Browser opened successfully');
  } catch (error) {
    console.error('Error opening browser:', error.message);
    process.exit(1);
  }
}

// Handle errors
main().catch(error => {
  console.error('Error:', error.message);
  process.exit(1);
});
