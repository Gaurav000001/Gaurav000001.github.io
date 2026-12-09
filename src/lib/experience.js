/**
 * Experience helpers shared by the build (hero "N+ years" figure) and the
 * experience timeline renderer.
 *
 * Dates are ISO year-month strings ("2024-07"). An end date is inclusive, so
 * "2025-03" counts March 2025. A missing/empty end date means the role is
 * ongoing and is counted up to the current month.
 *
 * Company grouping follows LinkedIn's rule: two positions at the same company
 * group only when the newer one starts within one month of the older one
 * ending. Otherwise (including a return after working elsewhere) they stay
 * separate company records.
 */

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

/** Parse an ISO-ish date ("2024-07", "2024-07-15") into { year, month }. */
export function parseMonth(value) {
  if (!value) return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? null
      : { year: value.getFullYear(), month: value.getMonth() + 1 };
  }

  const match = /^(\d{4})-(\d{1,2})/.exec(String(value));
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;

  return { year, month };
}

function monthIndex({ year, month }) {
  return year * 12 + (month - 1);
}

function currentMonth(today = new Date()) {
  return { year: today.getFullYear(), month: today.getMonth() + 1 };
}

/** "Apr 2025" */
export function formatMonthLabel(month) {
  return month ? `${MONTH_NAMES[month.month - 1]} ${month.year}` : "";
}

/** "1 yr 6 mos", "9 mos", "2 yrs" */
export function formatDuration(months) {
  const safeMonths = Math.max(0, Math.round(months));
  const years = Math.floor(safeMonths / 12);
  const rest = safeMonths % 12;

  const yearLabel = years
    ? `${years} yr${years === 1 ? "" : "s"}`
    : "";
  const monthLabel = rest
    ? `${rest} mo${rest === 1 ? "" : "s"}`
    : "";

  return [yearLabel, monthLabel].filter(Boolean).join(" ") || "0 mos";
}

/** Inclusive duration of one role in months. */
export function roleDurationMonths(role, today = new Date()) {
  const start = parseMonth(role.startDate);
  if (!start) return 0;

  const end = parseMonth(role.endDate) ?? currentMonth(today);
  return Math.max(0, monthIndex(end) - monthIndex(start) + 1);
}

/** "Apr 2025 – Sept 2026" / "Apr 2025 – Present" */
export function formatRolePeriod(role, today = new Date()) {
  const start = parseMonth(role.startDate);
  if (!start) return "";

  const end = parseMonth(role.endDate) ?? currentMonth(today);
  const isOngoing = !parseMonth(role.endDate);

  return `${formatMonthLabel(start)} – ${
    isOngoing ? "Present" : formatMonthLabel(end)
  }`;
}

/**
 * Group an ordered (newest first) role list into company blocks. A new role
 * joins the previous group when the company matches and it starts within one
 * month of that group's most recent role ending.
 */
export function groupExperienceRoles(roles = [], today = new Date()) {
  const groups = [];

  for (const role of roles) {
    const start = parseMonth(role.startDate);
    if (!start) continue;

    const end = parseMonth(role.endDate) ?? currentMonth(today);
    const previous = groups[groups.length - 1];
    const newestInGroup = previous?.roles[0];
    const newestStart = newestInGroup
      ? parseMonth(newestInGroup.startDate)
      : null;

    const contiguous =
      previous &&
      previous.company === role.company &&
      newestStart &&
      monthIndex(start) <= monthIndex(end) &&
      monthIndex(newestStart) - monthIndex(end) <= 1;

    if (contiguous) {
      previous.roles.push(role);
      previous.url ??= role.url;
      previous.logo ??= role.logo;
      previous.location ??= role.location;
    } else {
      groups.push({
        company: role.company,
        url: role.url,
        logo: role.logo,
        location: role.location,
        roles: [role],
      });
    }
  }

  for (const group of groups) {
    const starts = group.roles.map((role) => parseMonth(role.startDate));
    const ends = group.roles.map(
      (role) => parseMonth(role.endDate) ?? currentMonth(today),
    );

    group.start = starts.reduce((earliest, month) =>
      monthIndex(month) < monthIndex(earliest) ? month : earliest,
    );
    group.end = ends.reduce((latest, month) =>
      monthIndex(month) > monthIndex(latest) ? month : latest,
    );
    group.ongoing = group.roles.some((role) => !parseMonth(role.endDate));
    group.months = monthIndex(group.end) - monthIndex(group.start) + 1;
  }

  return groups;
}

/** Total experience in fractional years across every role. */
export function totalExperienceYears(roles = [], today = new Date()) {
  const months = roles.reduce(
    (sum, role) => sum + roleDurationMonths(role, today),
    0,
  );

  return months / 12;
}

/** Round down to the nearest half year (1, 1.5, 2, 2.5, …). */
export function roundExperienceYears(years, minimum = 1) {
  const rounded = Math.floor(years * 2) / 2;
  return Math.max(minimum, rounded);
}

/** Format the hero label, e.g. "2.5+". */
export function formatExperienceYears(years, minimum = 1) {
  return `${roundExperienceYears(years, minimum)}+`;
}
