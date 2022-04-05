class Countdown {
  constructor(targetDate, callback) {
    this.targetDate = new Date(targetDate).getTime();
    this.callback = callback;
  }
  start() {
    this.interval = setInterval(() => {
      const now = Date.now();
      const diff = this.targetDate - now;
      if (diff <= 0) {
        clearInterval(this.interval);
        this.callback({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      this.callback({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    }, 1000);
  }
  stop() { clearInterval(this.interval); }
}
export default Countdown;
