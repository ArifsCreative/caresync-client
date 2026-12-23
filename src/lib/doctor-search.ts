export const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "fee-low", label: "Lowest fee" },
  { value: "fee-high", label: "Highest fee" },
  { value: "experience", label: "Most experienced" },
  { value: "name", label: "Name, A to Z" },
];

const textFields = ["q", "department", "city", "mode", "minFee", "maxFee", "sort"] as const;
type Field = (typeof textFields)[number];
export type DoctorFilters = Record<Field, string>;

type Params = Record<string, string | string[] | undefined>;

function toFee(value: string) {
  return /^\d{1,6}$/.test(value) ? String(Math.min(Number(value), 500_000)) : "";
}

/** Reads filters from the address bar. Anything the API would refuse is dropped, so an odd link still opens. */
export function readFilters(params: Params): DoctorFilters {
  const read = (key: Field) => (typeof params[key] === "string" ? params[key].trim().slice(0, 60) : "");
  let minFee = toFee(read("minFee"));
  let maxFee = toFee(read("maxFee"));
  if (minFee && maxFee && Number(minFee) > Number(maxFee)) [minFee, maxFee] = [maxFee, minFee];

  const mode = read("mode");
  const sort = read("sort");
  return {
    q: read("q"),
    department: read("department"),
    city: read("city"),
    mode: mode === "online" || mode === "in-person" ? mode : "",
    minFee,
    maxFee,
    sort: sortOptions.some(({ value }) => value === sort) ? sort : "rating",
  };
}

export function readPage(params: Params) {
  const page = Number(params.page);
  return Number.isInteger(page) && page >= 1 && page <= 10_000 ? page : 1;
}

/** Leaves out empty filters and default choices, so links stay short. */
export function toQuery(filters: Partial<DoctorFilters>, page = 1) {
  const query = new URLSearchParams();
  for (const field of textFields) {
    const value = filters[field]?.trim();
    if (value && !(field === "sort" && value === "rating")) query.set(field, value);
  }
  if (page > 1) query.set("page", String(page));
  return query;
}

export function doctorsHref(filters: Partial<DoctorFilters>, page = 1) {
  const query = toQuery(filters, page).toString();
  return query ? `/doctors?${query}` : "/doctors";
}
