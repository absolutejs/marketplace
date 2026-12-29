// Package-owned offline checks. Only static call metadata is inspected.
const targets = [
  { from: "@absolutejs/marketplace", name: "assertIdempotencyKey" },
];
function inspect(input, { absent, unknown }) {
  function marketplace(r) {
    validate(
      r,
      arg(r, 0),
      "an idempotency key of 1–200 characters",
      (v) => typeof v === "string" && !!v.trim() && v.trim().length <= 200,
    );
  }
  function validate(r, v, label, valid) {
    if (v === unknown) r.pending.add(label);
    else if (!valid(v)) r.errors.add("Provide " + label);
  }
  function arg(r, index, key) {
    return r.call.argumentLiteral
      ? r.call.argumentLiteral(index, key)
      : unknown;
  }
  marketplace(input);
}
export default {
  contract: 1,
  check(context) {
    if (!context.reviewSource)
      return [
        {
          id: "source",
          label: "marketplace diagnostics",
          status: "skip",
          detail: "Use Doctor 0.147.0 or later for package source checks.",
        },
      ];
    return context.reviewSource(targets, inspect);
  },
};
