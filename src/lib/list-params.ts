type Params = Record<string, string | string[] | undefined>;

/** Reads the search box, filters and page from the address. Anything odd is dropped, so every link opens. */
export function readListParams<T extends string>(params: Params, filters: Record<T, readonly string[]>) {
  const values = {} as Record<T | "q", string>;
  values.q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  for (const name of Object.keys(filters) as T[]) {
    values[name] = filters[name].find((option) => option === params[name]) ?? "";
  }
  const page = /^[1-9]\d{0,3}$/.test(String(params.page)) ? Number(params.page) : 1;

  const queryFor = (number: number) => {
    const query = new URLSearchParams(Object.entries<string>(values).filter(([, value]) => value));
    if (number > 1) query.set("page", String(number));
    return query.toString();
  };
  return { values, page, queryFor };
}
