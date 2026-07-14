import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

function formatDate(date, type = "created") {
  if (!date) return "No date";

  const input = dayjs(date);
  const now = dayjs();

  if (type === "due") {
    return `Due: ${input.fromNow()}`;
  }

  const diffInDays = now.diff(input, "day");

  if (diffInDays < 1) {
    return `Added: ${input.fromNow()}`;
  }

  if (diffInDays < 7) {
    return `Added: ${input.format("dddd")}`;
  }

  return `Added: ${input.format("D MMM YYYY")}`;
}

export default formatDate;
