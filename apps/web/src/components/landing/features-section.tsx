import { CheckSquare, ChevronsUp, Clock, FileBadge, Key, Users } from "lucide-react";

import { FeatureCard } from "./feature-card";

export function FeaturesSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-end">
          <div>
            <p className="text-gray-500 text-sm mb-6 font-medium tracking-wide">Why Taito.ai?</p>
            <h2 className="text-4xl md:text-[3rem] font-medium tracking-tight leading-[1.1] text-gray-900">
              Grow your team,
              <br />
              not your people ops overhead
            </h2>
          </div>
          <div className="pb-2">
            <p className="text-gray-600 text-lg leading-relaxed">
              Between 30 and 300 headcount, the operational workload doubles before the budget does.
              Taito.ai handles the operational work automatically, so you can focus on building your
              company, not managing spreadsheets.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <FeatureCard
            title="One product for all things people"
            description="Employee records, time off, attendance, documents, pre-payroll, and performance run from one place, automatically. No more copying between systems manually."
            image={
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800')",
                  }}
                >
                  <div className="absolute inset-0 bg-gray-900/10 backdrop-blur-[2px]" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="grid grid-cols-3 gap-3 p-5 bg-white/40 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 w-full max-w-[240px]">
                    {[Users, CheckSquare, Clock, FileBadge, Key, ChevronsUp].map((Icon, i) => (
                      <div
                        key={Icon.displayName ?? i}
                        className="aspect-square bg-white rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <Icon className="w-5 h-5 text-gray-700" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            }
          />

          <FeatureCard
            title="Works where your team already does"
            description="Access everything and take action from Slack, Claude, or any tool in your stack. Your people data is always one message away."
            image={
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800')",
                  }}
                >
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="w-full bg-white/95 backdrop-blur-md shadow-xl rounded-xl border border-white p-5 text-xs flex flex-col gap-5">
                    <div className="flex items-center gap-2 text-gray-400 font-mono mb-1">
                      <span className="text-gray-400">#</span> onboarding
                    </div>
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-md bg-blue-100 overflow-hidden shrink-0">
                        <img src="https://i.pravatar.cc/100?img=1" alt="avatar" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          Olivia Hartley{" "}
                          <span className="text-gray-400 font-normal ml-1">9:14</span>
                        </div>
                        <div className="text-gray-600 mt-1 leading-relaxed">
                          <span className="text-blue-600 bg-blue-50 px-1 rounded">@Taito.ai</span>{" "}
                          start onboarding for Jane Doe — Engineering starts Mar 18
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-md bg-[#2a2a2a] text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                        T
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          Taito.ai <span className="text-gray-400 font-normal ml-1">9:14</span>
                        </div>
                        <div className="text-gray-600 mt-1 leading-relaxed">
                          Drafted UK employment contract · Provisioned Slack + Google Workspace ·
                          Scheduled day one orientation · Looped in onboarding buddy
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-md bg-blue-100 overflow-hidden shrink-0">
                        <img src="https://i.pravatar.cc/100?img=1" alt="avatar" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          Olivia Hartley{" "}
                          <span className="text-gray-400 font-normal ml-1">9:15</span>
                        </div>
                        <div className="text-gray-600 mt-1 leading-relaxed">
                          Love this — saved me an afternoon.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            }
          />

          <FeatureCard
            title="Regional compliance, no workarounds"
            description="Local leave rules, contract templates, and attendance policies automated from day one. No manual fixes, no annual corrections. Just correct by default."
            image={
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800')",
                  }}
                >
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="w-full bg-white/95 backdrop-blur-md shadow-xl rounded-xl border border-white overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-gray-100 text-[11px] font-medium text-gray-400 uppercase tracking-wider bg-white">
                      Time off policies
                    </div>
                    <div className="flex flex-col bg-white/50">
                      {[
                        {
                          flag: "https://flagcdn.com/w40/gb.png",
                          country: "United Kingdom",
                          policy: "28 days annual leave incl. bank holidays",
                        },
                        {
                          flag: "https://flagcdn.com/w40/se.png",
                          country: "Sweden",
                          policy: "25 days semester - statutory minimum",
                        },
                        {
                          flag: "https://flagcdn.com/w40/de.png",
                          country: "Germany",
                          policy: "30 days Urlaub from start date",
                        },
                      ].map((item, index, arr) => (
                        <div
                          key={item.country}
                          className={`px-5 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                            index < arr.length - 1 ? "border-b border-gray-50" : ""
                          } ${index === 1 ? "bg-gray-50/50" : ""}`}
                        >
                          <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 shadow-sm border border-gray-100">
                            <img
                              src={item.flag}
                              alt={item.country}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{item.country}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{item.policy}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
