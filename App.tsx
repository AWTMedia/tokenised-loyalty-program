import Container from "./ui/Container";
import Card, { CardBody, CardHeader } from "./ui/Card";
import { Stat } from "./ui/Stat";
import TokenFlow from "./ui/TokenFlow";
import LineChart from "./ui/LineChart";
import AreaChart from "./ui/AreaChart";
import Table from "./ui/Table";
import Toggle from "./ui/Toggle";
import { runSim, toCurrency } from "./lib/sim";
import { useMemo, useState } from "react";

export default function App() {
  const [bundlePremium, setBundlePremium] = useState(false);
  const [redemptionRate, setRedemptionRate] = useState(0.3);
  const [spendLift, setSpendLift] = useState(0.2);
  const [tokenGrowth, setTokenGrowth] = useState(50);
  const [tradGrowth] = useState(5);

  const params = useMemo(() => ({
    months: 12,
    initialCustomers: 200,
    avgSpend: 100,
    tokenBundlePremium: bundlePremium ? 0.20 : 0.0,
    spendLiftWithTokens: spendLift,
    tradGrowthPerMonth: tradGrowth,
    tokenGrowthPerMonth: tokenGrowth,
    redemptionRate,
    loyaltyCostTraditional: 0.10
  }), [bundlePremium, redemptionRate, spendLift, tokenGrowth, tradGrowth]);

  const rows = useMemo(() => runSim(params), [params]);
  const salesTrad = rows.map((r) => ({ x: r.month, y: Math.round(r.traditionalSales) }));
  const salesTok = rows.map((r) => ({ x: r.month, y: Math.round(r.tokenizedSales) }));
  const costCurve = Array.from({ length: 21 }, (_, i) => i / 20).map((rr) => ({
    x: Math.round(rr * 100),
    trad: params.loyaltyCostTraditional * 100,
    tok: params.loyaltyCostTraditional * rr * 100
  }));

  const totalTrad = rows.reduce((a, r) => a + r.traditionalSales, 0);
  const totalTok = rows.reduce((a, r) => a + r.tokenizedSales, 0);
  const avgTradCostPct = rows[0].traditionalCost * 100;
  const avgTokCostPct = rows[0].tokenizedEffectiveCost * 100;

  return (
    <div className="pb-16">
      <div className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
        <Container>
          <div className="py-10 sm:py-14">
            <h1 className="text-3xl font-bold tracking-tight text-ink">
              Tokenized Loyalty for Local Brands
            </h1>
            <p className="mt-3 max-w-2xl text-soft">
              Turn every purchase into a customer-owned digital asset. The more people buy, the more valuable tokens become. Redeem anytime as store credit.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Stat label="Baseline Price" value={toCurrency(100)} />
              <Stat label="Bundle Premium (toggle below)" value={bundlePremium ? "+20%" : "Off"} />
              <Stat label="Redemption Rate" value={`${Math.round(redemptionRate * 100)}%`} />
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Toggle label="Enable Product + Token Bundle (+20%)" checked={bundlePremium} onChange={setBundlePremium} />
          <div className="rounded-xl border border-line px-3 py-2">
            <label className="mr-2 text-sm text-soft">Redemption</label>
            <input type="range" min={0} max={1} step={0.05} value={redemptionRate} onChange={(e) => setRedemptionRate(parseFloat(e.target.value))} />
            <span className="ml-2 text-sm text-ink">{Math.round(redemptionRate * 100)}%</span>
          </div>
          <div className="rounded-xl border border-line px-3 py-2">
            <label className="mr-2 text-sm text-soft">Spend Lift</label>
            <input type="range" min={0} max={0.4} step={0.05} value={spendLift} onChange={(e) => setSpendLift(parseFloat(e.target.value))} />
            <span className="ml-2 text-sm text-ink">{Math.round(spendLift * 100)}%</span>
          </div>
          <div className="rounded-xl border border-line px-3 py-2">
            <label className="mr-2 text-sm text-soft">Token Growth / mo</label>
            <input type="range" min={0} max={120} step={10} value={tokenGrowth} onChange={(e) => setTokenGrowth(parseInt(e.target.value))} />
            <span className="ml-2 text-sm text-ink">{tokenGrowth}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader title="How It Works" subtitle="Closed-loop, brand-backed economy" />
            <CardBody>
              <ul className="list-disc pl-5 text-sm text-ink">
                <li><span className="font-medium">Every purchase</span> issues a token (configurable rate; e.g., 1 unit = 1 token).</li>
                <li>Tokens are <span className="font-medium">redeemable as store credit</span> (utility floor), and <span className="font-medium">burn on redemption</span>.</li>
                <li>As more customers buy and fewer redeem, <span className="font-medium">scarcity pushes value up</span>—early holders benefit.</li>
                <li>Phase 2 adds optional <span className="font-medium">Product+Token bundle</span> (+20% premium), once trust is established.</li>
                <li>Later phases: <span className="font-medium">cross-brand swaps</span> and optional DEX listing.</li>
              </ul>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Token Flow" subtitle="Buy → Mint → Hold → Redeem → Burn → Scarcity" />
            <CardBody><TokenFlow /></CardBody>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader title="Financial Simulation (12 months)" subtitle="Traditional vs. Tokenized (SVG charts; interactive controls above)" />
            <CardBody>
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <div className="section-title">Monthly Sales</div>
                  <p className="muted mb-2">Includes spend lift, growth, and optional bundle premium.</p>
                  <AreaChart seriesA={salesTrad} seriesB={salesTok} labels={["Traditional Sales", "Tokenized Sales"]} />
                </div>
                <div className="grid gap-3 md:grid-rows-3">
                  <div className="row-span-1 grid grid-cols-2 gap-3">
                    <Stat label="Total Traditional" value={toCurrency(totalTrad)} />
                    <Stat label="Total Tokenized" value={toCurrency(totalTok)} />
                  </div>
                  <div className="row-span-2">
                    <div className="section-title">Effective Cost vs. Redemption</div>
                    <p className="muted mb-2">Traditional cost fixed at 10%. Tokenized cost scales with redemption.</p>
                    <LineChart data={costCurve.map((d) => ({ x: d.x, y: d.trad }))} yLabel="% of Sales" xLabel="Redemption Rate (%)" formatY={(y) => `${y.toFixed(0)}%`} />
                    <LineChart data={costCurve.map((d) => ({ x: d.x, y: d.tok }))} yLabel="% of Sales" xLabel="Redemption Rate (%)" formatY={(y) => `${y.toFixed(0)}%`} />
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Table
                  columns={[
                    { key: "m", header: "Month" },
                    { key: "tc", header: "Trad. Customers", align: "right" },
                    { key: "ts", header: "Trad. Sales", align: "right" },
                    { key: "kc", header: "Tokenized Customers", align: "right" },
                    { key: "ks", header: "Tokenized Sales", align: "right" }
                  ]}
                  rows={rows.map((r) => ({
                    m: r.month,
                    tc: r.traditionalCustomers.toLocaleString(),
                    ts: toCurrency(r.traditionalSales),
                    kc: r.tokenizedCustomers.toLocaleString(),
                    ks: toCurrency(r.tokenizedSales)
                  }))}
                />
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader title="Why It Outperforms Points" />
            <CardBody>
              <ul className="list-disc pl-5 text-sm text-ink">
                <li><span className="font-medium">Variable, not fixed</span>: cost falls when fewer redeem.</li>
                <li><span className="font-medium">Upside incentives</span>: customers hold for tiers & appreciation.</li>
                <li><span className="font-medium">Network effect</span>: more buyers → stronger token value pressure.</li>
                <li><span className="font-medium">Cash-flow friendly</span>: liability paid in-kind on redemption.</li>
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Stat label="Avg Trad. Cost" value={`${avgTradCostPct.toFixed(0)}%`} />
                <Stat label="Avg Tokenized Cost*" value={`${avgTokCostPct.toFixed(0)}%`} />
              </div>
              <p className="muted mt-2">*At current redemption slider value.</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Risks & Mitigations" />
            <CardBody>
              <ul className="list-disc pl-5 text-sm text-ink">
                <li><span className="font-medium">100% redemption</span> → behaves like classic points (net-zero). Mitigate with tier perks & holding rewards.</li>
                <li><span className="font-medium">Customer confusion</span> → abstract crypto UX; present as “points with upside.”</li>
                <li><span className="font-medium">Over-speculation</span> → cap redemption bands; Phase 1 closed-loop.</li>
                <li><span className="font-medium">Regulatory</span> → loyalty credit first; optional trading later.</li>
              </ul>
            </CardBody>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader title="GTM Plan & Roadmap" />
            <CardBody>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <div className="section-title">Go-to-Market (90 days)</div>
                  <ol className="mt-2 list-decimal pl-5 text-sm text-ink">
                    <li>Launch on a single hero SKU (coffee). Tokens as bonus; no price change.</li>
                    <li>Staff 10-sec script; in-store signage. Leaderboards for holders.</li>
                    <li>PR + micro-influencers: “Coffee with crypto in [City].”</li>
                    <li>Measure: CAC, redemption%, CLV lift, new customers/mo.</li>
                  </ol>
                </div>
                <div>
                  <div className="section-title">Roadmap</div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-ink">
                    <li><span className="font-medium">Phase 1</span>: Closed-loop loyalty, burn on redemption.</li>
                    <li><span className="font-medium">Phase 2</span>: Optional bundle pricing (+20%), tiers & staking.</li>
                    <li><span className="font-medium">Phase 3</span>: Cross-brand swaps (local marketplace).</li>
                    <li><span className="font-medium">Phase 4</span>: Optional DEX liquidity (if/when ready).</li>
                  </ul>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="mt-8 text-center text-xs text-soft">
          © {new Date().getFullYear()} Tokenized Loyalty Demo — Built with React + Tailwind (SVG charts)
        </div>
      </Container>
    </div>
  );
}