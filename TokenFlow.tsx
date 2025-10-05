export default function TokenFlow() {
  const steps = [
    "Buy Product",
    "Token Minted",
    "Hold / Tier Perks / P2P",
    "Redeem as Credit",
    "Burn on Redemption",
    "Scarcity → Value Pressure ↑"
  ];
  return (
    <div className="relative grid gap-3 sm:grid-cols-2 md:grid-cols-3">
      {steps.map((s, i) => (
        <div key={s} className="rounded-xl border border-line p-4">
          <div className="text-sm font-semibold text-ink">{s}</div>
          <div className="mt-1 text-xs text-soft">
            {i === 0 && "Customer pays normal price (Phase 1) or bundle premium (Phase 2)."}
            {i === 1 && "1 token per unit (configurable)."}
            {i === 2 && "Holding, status tiers, or internal swaps increase engagement."}
            {i === 3 && "Customer uses tokens as store credit (floor utility)."}
            {i === 4 && "Supply reduced, controlling inflation."}
            {i === 5 && "More buyers + fewer redeemers increases value pressure."}
          </div>
        </div>
      ))}
    </div>
  );
}