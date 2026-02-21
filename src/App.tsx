import { useState } from "react";
import { cn } from "./utils/cn";

// iOS Style Toggle
function IosToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2",
        checked ? "bg-green-500" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition-transform duration-300 ease-out",
          "flex items-center justify-center",
          checked ? "translate-x-6" : "translate-x-0.5"
        )}
      >
        {checked && (
          <svg className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </span>
    </button>
  );
}

// Android Style Toggle (Material Design)
function AndroidToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
        checked ? "bg-indigo-600" : "bg-gray-400",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-all duration-200 ease-in-out",
          checked ? "translate-x-5 scale-110" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

// Custom Themed Toggle - Sunset
function SunsetToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-8 w-16 items-center rounded-full transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2",
        checked 
          ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600" 
          : "bg-gradient-to-r from-gray-300 to-gray-400",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition-all duration-500 ease-out",
          checked ? "translate-x-8 rotate-180" : "translate-x-0.5 rotate-0"
        )}
      >
        <span className={cn("flex h-full w-full items-center justify-center transition-opacity duration-300", checked ? "opacity-100" : "opacity-0")}>
          <svg className="h-4 w-4 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        </span>
        <span className={cn("absolute inset-0 flex items-center justify-center transition-opacity duration-300", checked ? "opacity-0" : "opacity-100")}>
          <svg className="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

// Custom Themed Toggle - Ocean
function OceanToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-14 items-center rounded-full border-2 transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2",
        checked 
          ? "border-cyan-500 bg-cyan-50" 
          : "border-gray-300 bg-gray-100",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-6 w-6 transform rounded-full transition-all duration-300 ease-out",
          checked 
            ? "translate-x-6 bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-200" 
            : "translate-x-0 bg-gray-300"
        )}
      />
    </button>
  );
}

// Animated Bouncy Toggle
function BouncyToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2",
        checked ? "bg-pink-500" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition-all duration-300",
          "ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]",
          checked ? "translate-x-6 scale-110" : "translate-x-0.5 scale-90"
        )}
      />
    </button>
  );
}

// Elastic Toggle with Spring Animation
function ElasticToggle({ checked, onChange, disabled = false }: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2",
        checked ? "bg-emerald-500" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-6 w-6 transform rounded-full bg-white shadow transition-all duration-500",
          "ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          checked ? "translate-x-5" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

// Toggle with Label Component
function ToggleWithLabel({ 
  label, 
  description, 
  children 
}: { 
  label: string; 
  description?: string; 
  children: React.ReactNode 
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {description && <span className="text-xs text-gray-500">{description}</span>}
      </div>
      {children}
    </div>
  );
}

export function App() {
  const [iosChecked, setIosChecked] = useState(true);
  const [androidChecked, setAndroidChecked] = useState(false);
  const [sunsetChecked, setSunsetChecked] = useState(true);
  const [oceanChecked, setOceanChecked] = useState(false);
  const [bouncyChecked, setBouncyChecked] = useState(true);
  const [elasticChecked, setElasticChecked] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zinc-100 p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-indigo-200">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <circle cx="8" cy="12" r="2" fill="currentColor" />
              <circle cx="16" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Toggle Switch Showcase</h1>
          <p className="mt-2 text-slate-500">Beautiful, accessible toggle switches with satisfying interactions</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* iOS Style */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">iOS Style</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Notifications" 
                description="Receive push notifications"
              >
                <IosToggle checked={iosChecked} onChange={setIosChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Location Services" 
                description="Allow location access"
              >
                <IosToggle checked={!iosChecked} onChange={() => setIosChecked(!iosChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <IosToggle checked={false} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>

          {/* Android Style */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Android Style</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Dark Mode" 
                description="Enable dark theme"
              >
                <AndroidToggle checked={androidChecked} onChange={setAndroidChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Auto Sync" 
                description="Sync data automatically"
              >
                <AndroidToggle checked={!androidChecked} onChange={() => setAndroidChecked(!androidChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <AndroidToggle checked={true} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>

          {/* Custom Themed - Sunset */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Sunset Theme</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Evening Mode" 
                description="Warm color temperature"
              >
                <SunsetToggle checked={sunsetChecked} onChange={setSunsetChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Sunset Alarm" 
                description="Wake up with sunrise simulation"
              >
                <SunsetToggle checked={!sunsetChecked} onChange={() => setSunsetChecked(!sunsetChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <SunsetToggle checked={false} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>

          {/* Custom Themed - Ocean */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Ocean Theme</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Water Reminder" 
                description="Stay hydrated"
              >
                <OceanToggle checked={oceanChecked} onChange={setOceanChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Blue Light Filter" 
                description="Reduce eye strain"
              >
                <OceanToggle checked={!oceanChecked} onChange={() => setOceanChecked(!oceanChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <OceanToggle checked={true} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>

          {/* Animated - Bouncy */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Bouncy Animation</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Fun Mode" 
                description="Playful interactions"
              >
                <BouncyToggle checked={bouncyChecked} onChange={setBouncyChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Celebration" 
                description="Animate on success"
              >
                <BouncyToggle checked={!bouncyChecked} onChange={() => setBouncyChecked(!bouncyChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <BouncyToggle checked={false} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>

          {/* Animated - Elastic */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Elastic Animation</h2>
            <div className="space-y-4">
              <ToggleWithLabel 
                label="Spring Effect" 
                description="Natural spring physics"
              >
                <ElasticToggle checked={elasticChecked} onChange={setElasticChecked} />
              </ToggleWithLabel>
              <ToggleWithLabel 
                label="Smooth Transition" 
                description="Gradual easing"
              >
                <ElasticToggle checked={!elasticChecked} onChange={() => setElasticChecked(!elasticChecked)} />
              </ToggleWithLabel>
              <ToggleWithLabel label="Disabled State">
                <ElasticToggle checked={true} onChange={() => {}} disabled />
              </ToggleWithLabel>
            </div>
          </div>
        </div>

        {/* All Disabled States Showcase */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Disabled States Comparison</h2>
          <div className="flex flex-wrap items-center justify-center gap-8 py-4">
            <div className="text-center">
              <IosToggle checked={false} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">iOS</p>
            </div>
            <div className="text-center">
              <AndroidToggle checked={true} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Android</p>
            </div>
            <div className="text-center">
              <SunsetToggle checked={false} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Sunset</p>
            </div>
            <div className="text-center">
              <OceanToggle checked={true} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Ocean</p>
            </div>
            <div className="text-center">
              <BouncyToggle checked={false} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Bouncy</p>
            </div>
            <div className="text-center">
              <ElasticToggle checked={true} onChange={() => {}} disabled />
              <p className="mt-2 text-xs text-gray-500">Elastic</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-sm text-gray-500">
          <p>All toggles are fully accessible with keyboard navigation and screen reader support.</p>
        </div>
      </div>
    </div>
  );
}
