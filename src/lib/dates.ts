export const toUtcDateString = (value: Date | string) => {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.valueOf())) {
    throw new Error(`Invalid date: ${String(value)}`);
  }

  return date.toISOString().slice(0, 10);
};

export const newsDateModified = (data: {
  date: Date | string;
  dateModified?: Date | string;
  updatedDate?: Date | string;
}) => toUtcDateString(data.dateModified ?? data.updatedDate ?? data.date);
