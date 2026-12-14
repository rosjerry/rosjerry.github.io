import { useEffect, useState } from "react";
import { GITHUB_USERNAME } from "../config.js";
import { buildCalendar, dayLabel, loadContributions } from "../lib/contributions.js";

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

export default function ActivityHeatmap() {
  const [calendar, setCalendar] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    loadContributions()
      .then((data) => {
        if (cancelled) return;
        setCalendar(buildCalendar(data.contributions));
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const totalLabel =
    calendar?.total === 1
      ? "1 contribution in the last year"
      : `${(calendar?.total ?? 0).toLocaleString("en-US")} contributions in the last year`;

  return (
    <section className="activity wrap" id="activity" aria-labelledby="activity-heading">
      <div className="activity-head">
        {status === "ready" ? <p className="meta">{totalLabel}</p> : null}
      </div>

      {status === "loading" ? (
        <p className="activity-note">Loading public activity…</p>
      ) : null}

      {status === "error" ? (
        <p className="activity-note">
          Public contribution data is unavailable right now. See{" "}
          <a href={`https://github.com/${GITHUB_USERNAME}`}>GitHub</a>.
        </p>
      ) : null}

      {status === "ready" && calendar ? (
        <>
          <div className="heatmap-scroll">
            <div className="heatmap">
              <span className="heatmap-corner" aria-hidden="true" />
              <div className="heatmap-months" aria-hidden="true">
                {calendar.labels.map((label, index) => (
                  <span key={`${label}-${index}`}>{label}</span>
                ))}
              </div>
              <div className="heatmap-weekdays" aria-hidden="true">
                {WEEKDAY_LABELS.map((label, index) => (
                  <span key={index}>{label}</span>
                ))}
              </div>
              <div
                className="heatmap-weeks"
                role="grid"
                aria-label="Contributions in the last year"
              >
                {calendar.weeks.map((week) => (
                  <div className="heatmap-week" role="row" key={week[0].date}>
                    {week.map((day) => (
                      <span
                        key={day.date}
                        className={day.future ? "heat-day is-future" : "heat-day"}
                        data-level={day.future ? 0 : day.level}
                        role="gridcell"
                        title={day.future ? undefined : dayLabel(day)}
                        aria-label={day.future ? undefined : dayLabel(day)}
                        aria-hidden={day.future ? true : undefined}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="heatmap-legend">
            <a href={`https://github.com/${GITHUB_USERNAME}`}>@{GITHUB_USERNAME}</a>
            <p className="heatmap-scale" aria-hidden="true">
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <span key={level} className="heat-day" data-level={level} />
              ))}
              More
            </p>
          </div>
        </>
      ) : null}
    </section>
  );
}
