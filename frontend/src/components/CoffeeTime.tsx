"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Bell,
  BellOff,
  Check,
  Clock3,
  Coffee,
  Moon,
  Sun,
  Sunrise,
} from "lucide-react";

function toMinutes(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatMinutes(value: number) {
  const normalized = ((value % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

const reminderStorageKey = "brew-time-coffee-reminder";

export default function CoffeeTime() {
  const reduceMotion = useReducedMotion();

  const [wakeTime, setWakeTime] = useState("07:00");
  const [sleepTime, setSleepTime] = useState("22:00");
  const [lastCoffee, setLastCoffee] = useState("");
  const [now, setNow] = useState("");
  const [reminderTime, setReminderTime] = useState("09:00");
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [reminderMessage, setReminderMessage] = useState("");

  useEffect(() => {
    const update = () => {
      const date = new Date();
      setNow(
        `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`
      );
    };

    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }

    try {
      const saved = localStorage.getItem(reminderStorageKey);
      if (saved) {
        const settings = JSON.parse(saved);
        if (typeof settings.time === "string") setReminderTime(settings.time);
        if (typeof settings.enabled === "boolean") setReminderEnabled(settings.enabled);
      }
    } catch {
      setReminderMessage("Pengaturan pengingat tidak dapat dibaca.");
    }

    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;

    localStorage.setItem(
      reminderStorageKey,
      JSON.stringify({
        time: reminderTime,
        enabled: reminderEnabled,
      })
    );
  }, [settingsLoaded, reminderTime, reminderEnabled]);

  const recommendation = useMemo(() => {
    const wake = toMinutes(wakeTime);
    let sleep = toMinutes(sleepTime);

    if (sleep <= wake) sleep += 1440;

    const start = wake + 60;
    const cutoff = sleep - 480;
    const valid = cutoff > start;

    let current = now ? toMinutes(now) : wake;
    if (current < wake) current += 1440;

    const withinWindow = valid && current >= start && current <= cutoff;
    const beforeWindow = current < start;
    const afterCutoff = current > cutoff;

    let lastCoffeeMessage = "";

    if (lastCoffee) {
      let last = toMinutes(lastCoffee);
      if (last < wake) last += 1440;

      const remaining = cutoff - last;

      lastCoffeeMessage =
        remaining <= 0
          ? "Waktu konsumsi terakhir sudah melewati batas perencanaan sebelum tidur."
          : `Ada sekitar ${Math.floor(remaining / 60)} jam ${remaining % 60} menit antara konsumsi terakhir dan batas waktu perencanaan.`;
    }

    const duration = Math.max(1, sleep - wake);
    const progress = Math.max(
      0,
      Math.min(100, ((current - wake) / duration) * 100)
    );

    return {
      valid,
      start: formatMinutes(start),
      cutoff: formatMinutes(cutoff),
      withinWindow,
      beforeWindow,
      afterCutoff,
      lastCoffeeMessage,
      progress,
    };
  }, [wakeTime, sleepTime, lastCoffee, now]);

  const timeline = [
    { time: wakeTime, label: "Wake up", icon: Sunrise },
    { time: recommendation.start, label: "Coffee window", icon: Coffee },
    { time: recommendation.cutoff, label: "Last recommended time", icon: Sun },
    { time: sleepTime, label: "Rest time", icon: Moon },
  ];

  useEffect(() => {
    if (!settingsLoaded || !reminderEnabled || permission !== "granted") return;

    const checkReminder = () => {
      const date = new Date();
      const currentTime =
        `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;

      if (currentTime !== reminderTime) return;

      const dateKey = `${reminderStorageKey}-${date.toLocaleDateString("en-CA")}`;

      if (localStorage.getItem(dateKey) === "sent") return;

      new Notification("It's Coffee Time! ☕", {
        body: "Your scheduled coffee moment is here. Take a little break and enjoy your cup.",
        tag: "brew-time-coffee-reminder",
      });

      localStorage.setItem(dateKey, "sent");
      setReminderMessage("Pengingat hari ini sudah dikirim.");
    };

    checkReminder();
    const timer = window.setInterval(checkReminder, 15000);

    return () => window.clearInterval(timer);
  }, [settingsLoaded, reminderEnabled, reminderTime, permission]);

  async function toggleReminder() {
    setReminderMessage("");

    if (!("Notification" in window)) {
      setReminderMessage("Browser ini belum mendukung notifikasi.");
      return;
    }

    if (reminderEnabled) {
      setReminderEnabled(false);
      setReminderMessage("Pengingat berhasil dimatikan.");
      return;
    }

    let currentPermission = Notification.permission;

    if (currentPermission !== "granted") {
      currentPermission = await Notification.requestPermission();
    }

    setPermission(currentPermission);

    if (currentPermission === "granted") {
      setReminderEnabled(true);
      setReminderMessage("Pengingat aktif. Biarkan halaman terbuka agar notifikasi dapat dikirim.");
    } else {
      setReminderEnabled(false);
      setReminderMessage("Izin notifikasi belum diberikan. Izinkan notifikasi melalui pengaturan browser.");
    }
  }

  const motionTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: "easeOut" as const };

  return (
    <main className="coffee-time-page">
      <section className="ct-hero">
        <div className="ct-hero-image" />
        <div className="ct-hero-shade" />
        <div className="ct-container ct-hero-content">
          <span className="ct-eyebrow">A MORE MINDFUL COFFEE ROUTINE</span>
          <h1>Find your perfect <em>coffee moment.</em></h1>
          <p>
            Discover a coffee schedule that works with your daily rhythm
            and helps you stay mindful of your sleep.
          </p>
          <a href="#planner" className="ct-hero-link">
            FIND YOUR COFFEE TIME <ArrowDown size={15} />
          </a>
        </div>
        <span className="ct-hero-index">BREW TIME / DAILY RITUAL</span>
      </section>

      <section className="ct-intro ct-container">
        <span className="ct-kicker">YOUR DAILY RITUAL</span>
        <h2>Good coffee deserves <em>good timing.</em></h2>
        <p>
          Caffeine affects people differently. Use this planner to explore
          a practical coffee window based on your waking and sleeping schedule.
        </p>
      </section>

      <section className="ct-planner-section" id="planner">
        <div className="ct-container">
          <div className="ct-section-heading">
            <div>
              <span className="ct-kicker">PERSONAL COFFEE PLANNER</span>
              <h2>Build your <em>coffee schedule.</em></h2>
            </div>
            <span className="ct-live-time">
              <Clock3 size={15} /> LOCAL TIME: {now || "--:--"}
            </span>
          </div>

          <div className="ct-planner-grid">
            <div className="ct-input-panel">
              <span className="ct-panel-number">01 / YOUR DAILY ROUTINE</span>
              <h3>Tell us about your day.</h3>
              <p>Set your usual waking and sleeping times.</p>

              <label htmlFor="ct-wake"><Sunrise size={18} /> Wake-up time</label>
              <input id="ct-wake" type="time" value={wakeTime}
                onChange={(event) => setWakeTime(event.target.value)} />

              <label htmlFor="ct-sleep"><Moon size={18} /> Bedtime</label>
              <input id="ct-sleep" type="time" value={sleepTime}
                onChange={(event) => setSleepTime(event.target.value)} />

              <label htmlFor="ct-last"><Coffee size={18} /> Last coffee (optional)</label>
              <input id="ct-last" type="time" value={lastCoffee}
                onChange={(event) => setLastCoffee(event.target.value)} />

              <p className="ct-input-note">
                Your last coffee time is an additional reference, not a measurement
                of caffeine remaining in your body.
              </p>
            </div>

            <div className="ct-result-panel">
              <span className="ct-panel-number">02 / YOUR RECOMMENDATION</span>

              <AnimatePresence mode="wait">
                {recommendation.valid ? (
                  <motion.div
                    key={`${recommendation.start}-${recommendation.cutoff}`}
                    className="ct-result-content"
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={motionTransition}
                  >
                    <motion.div
                      className="ct-result-icon"
                      animate={reduceMotion ? undefined : { rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      <Coffee size={25} />
                    </motion.div>

                    <span className="ct-result-label">SUGGESTED COFFEE WINDOW</span>
                    <h3>{recommendation.start}<span> — </span>{recommendation.cutoff}</h3>
                    <p>
                      A planning window beginning one hour after waking and ending
                      eight hours before your usual bedtime.
                    </p>

                    <div className={`ct-status ${
                      recommendation.withinWindow ? "is-good" :
                      recommendation.beforeWindow ? "is-wait" : "is-late"
                    }`}>
                      {recommendation.withinWindow
                        ? "You're within your suggested window."
                        : recommendation.beforeWindow
                          ? "Your suggested window has not started yet."
                          : "Your suggested window has passed."}
                    </div>

                    {lastCoffee && <p className="ct-last-note">{recommendation.lastCoffeeMessage}</p>}
                  </motion.div>
                ) : (
                  <motion.div
                    key="invalid"
                    className="ct-invalid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Clock3 size={28} />
                    <h3>Your schedule needs adjusting.</h3>
                    <p>
                      There is not enough time between your wake-up time and
                      the planning cutoff. Try adjusting your schedule.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            className="ct-timeline-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={motionTransition}
          >
            <div className="ct-timeline-heading">
              <div>
                <span className="ct-kicker">YOUR DAILY RHYTHM</span>
                <h3>A day in your <em>coffee routine.</em></h3>
              </div>
              <span className="ct-timeline-now">{now || "--:--"} NOW</span>
            </div>

            <div className="ct-progress-track">
              <motion.div
                className="ct-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${recommendation.progress}%` }}
                transition={motionTransition}
              />
              <motion.span
                className="ct-progress-dot"
                animate={{ left: `${recommendation.progress}%` }}
                transition={motionTransition}
              />
            </div>

            <div className="ct-timeline-items">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    className="ct-timeline-item"
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...motionTransition, delay: index * 0.08 }}
                  >
                    <span className="ct-timeline-icon"><Icon size={17} /></span>
                    <strong>{item.time}</strong>
                    <span>{item.label}</span>
                  </motion.div>
                );
              })}
            </div>
            <p className="ct-timeline-note">
              The progress indicator follows your current local time within your daily schedule.
            </p>
          </motion.div>

          <motion.div
            className="ct-reminder-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={motionTransition}
          >
            <div className="ct-reminder-copy">
              <span className="ct-kicker">A GENTLE LITTLE NUDGE</span>
              <h3>Never miss your <em>coffee moment.</em></h3>
              <p>Choose a time and let your browser remind you when it is time for a coffee break.</p>
            </div>

            <div className="ct-reminder-controls">
              <label htmlFor="ct-reminder-time">REMINDER TIME</label>
              <input
                id="ct-reminder-time"
                type="time"
                value={reminderTime}
                onChange={(event) => setReminderTime(event.target.value)}
              />
              <button
                type="button"
                className={`ct-reminder-button ${reminderEnabled ? "is-active" : ""}`}
                onClick={toggleReminder}
              >
                {reminderEnabled ? <BellOff size={17} /> : <Bell size={17} />}
                {reminderEnabled ? "Turn off reminder" : "Enable reminder"}
              </button>
              <span className="ct-reminder-status" aria-live="polite">
                {reminderEnabled ? <Check size={14} /> : <Bell size={14} />}
                {reminderMessage || (reminderEnabled ? "Reminder is enabled" : "Reminder is currently off")}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="ct-tips ct-container">
        <span className="ct-kicker">A LITTLE COFFEE WISDOM</span>
        <h2>Make room for <em>better rest.</em></h2>
        <div className="ct-tip-grid">
          <article><Sun size={23} /><h3>Know your rhythm</h3><p>Your daily routine and sensitivity to caffeine matter. Pay attention to how coffee affects you.</p></article>
          <article><Clock3 size={23} /><h3>Mind the timing</h3><p>Caffeine can remain active for hours. Consider avoiding it close to your usual bedtime.</p></article>
          <article><Moon size={23} /><h3>Protect your sleep</h3><p>If coffee affects your sleep, move your last serving earlier or choose a decaffeinated option.</p></article>
        </div>
      </section>

      <section className="ct-disclaimer">
        <div className="ct-container">
          <strong>A mindful note</strong>
          <p>
            This planner provides a general scheduling guideline, not medical advice.
            Caffeine sensitivity and metabolism vary between individuals. The eight-hour
            interval is a conservative planning reference, not a guarantee that caffeine
            has left your system. Browser reminders require notification permission and
            this page to remain open.
          </p>
        </div>
      </section>

      <section className="ct-closing">
        <div className="ct-container">
          <span className="ct-kicker">SLOW DOWN. SIP. ENJOY.</span>
          <h2>Make every cup <em>count.</em></h2>
          <a href="/">BACK TO BREW TIME <ArrowUpRight size={16} /></a>
        </div>
      </section>
    </main>
  );
}
