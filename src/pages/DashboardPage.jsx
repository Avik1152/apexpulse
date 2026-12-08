import { useState, useEffect } from "react";
import DashboardNavBar from "../components/DashboardNavBar";
import SessionHeader from "../components/SessionHeader";
import LiveTimingBoard from "../components/LiveTimingBoard";
import TelemetryGauges from "../components/TelemetryGauges";
import TyreStrategyPanel from "../components/TyreStrategyPanel";
import RaceControlFeed from "../components/RaceControlFeed";
import ScrollTopButton from "../components/ScrollTopButton";
// import Footer from "../components/Footer";
import {
  INITIAL_SESSION,
  INITIAL_DRIVERS,
  INITIAL_MESSAGES,
} from "../data/raceData";
import styles from "../css/DashboardPage.module.css";

function cloneInitialDrivers() {
  return INITIAL_DRIVERS.map((driver) => ({ ...driver }));
}

export default function DashboardPage() {
  const [isLive, setIsLive] = useState(true);
  const [session, setSession] = useState(INITIAL_SESSION);
  const [drivers, setDrivers] = useState(cloneInitialDrivers);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [selectedDriverId, setSelectedDriverId] = useState("nor");

  useEffect(() => {
    if (!isLive) return;

    const timer = setInterval(() => {
      setSession((prev) => {
        if (prev.currentLap >= prev.totalLaps) return prev;
        const nextLap = prev.currentLap + 1;

        setMessages((prevMsgs) => [
          {
            id: `rc-lap-${nextLap}-${Date.now()}`,
            lap: nextLap,
            time: new Date().toTimeString().slice(0, 8),
            category: "SECTOR",
            severity: "info",
            text: `Lap ${nextLap} telemetry packet synced across timing tower.`,
          },
          ...prevMsgs,
        ]);

        return { ...prev, currentLap: nextLap };
      });

      setDrivers((prevDrivers) =>
        prevDrivers.map((driver, idx) => {
          const nextWear = Math.min(100, driver.wearPercent + 2);
          const nextStintLap = driver.stintLap + 1;
          const speedOffset = ((idx * 3 + nextStintLap) % 7) - 3;

          return {
            ...driver,
            tyreAge: driver.tyreAge + 1,
            stintLap: nextStintLap,
            wearPercent: nextWear,
            speed: driver.speed + speedOffset,
            rpm: Math.min(
              12400,
              Math.max(10400, driver.rpm + speedOffset * 45),
            ),
            ers: Math.max(15, driver.ers - 2),
          };
        }),
      );
    }, 2000);

    return () => clearInterval(timer);
  }, [isLive]);

  function handleResetSession() {
    setIsLive(false);
    setSession(INITIAL_SESSION);
    setDrivers(cloneInitialDrivers());
    setMessages(INITIAL_MESSAGES);
    setSelectedDriverId("nor");
  }

  const activeDriver =
    drivers.find((driver) => driver.id === selectedDriverId) || drivers[0];

  const telemetryData = {
    driverCode: activeDriver.code,
    driverName: activeDriver.name,
    team: activeDriver.team,
    speed: activeDriver.speed,
    gear: activeDriver.gear,
    rpm: activeDriver.rpm,
    throttle: activeDriver.throttle,
    brake: activeDriver.brake,
    ers: activeDriver.ers,
  };

  const strategyData = {
    driverCode: activeDriver.code,
    driverName: activeDriver.name,
    currentCompound: activeDriver.compound,
    stintLap: activeDriver.stintLap,
    maxRecommendedLaps: activeDriver.maxRecommendedLaps,
    wearPercent: activeDriver.wearPercent,
    pitStops: activeDriver.pitStops,
    pitWindow: activeDriver.pitWindow,
    plannedPlan: activeDriver.plannedPlan,
  };

  return (
    <div className={styles.pageShell}>
      <DashboardNavBar
        isLive={isLive}
        onToggleLive={() => setIsLive((prev) => !prev)}
        onResetSession={handleResetSession}
      />

      <main className={styles.dashboardMain}>
        <div className={styles.dashboardContainer}>
          <SessionHeader session={session} />

          <div className={styles.dashboardGrid}>
            <div className={styles.primaryColumn}>
              <LiveTimingBoard
                drivers={drivers}
                selectedDriverId={selectedDriverId}
                onSelectDriver={(driver) => setSelectedDriverId(driver.id)}
              />
              <RaceControlFeed messages={messages} />
            </div>

            <aside
              className={styles.sideColumn}
              aria-label="Selected driver telemetry and strategy"
            >
              <TelemetryGauges telemetry={telemetryData} />
              <TyreStrategyPanel strategy={strategyData} />
            </aside>
          </div>
        </div>
      </main>

      <ScrollTopButton />
      {/* <Footer /> */}
    </div>
  );
}
