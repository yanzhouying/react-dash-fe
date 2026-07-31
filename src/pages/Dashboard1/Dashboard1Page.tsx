
/**
 * 
 */
import Dashboard1Header from "./components/Dashboard1Header";
import DashboardFilter from "./components/DashboardFilter";
import SummaryCardList from "./components/Summary/SummaryCardList";
import RiskSection from "./components/Risk/RiskSection";
import DailyObservationSection from "./components/Observation/DailyObservationSection";
import AccommodationSection from "./components/Accommodation/AccommodationSection";

const Dashboard1Page = () => {

    return (

        <div className="w-full h-full bg-slate-100">

            <Dashboard1Header />

            <DashboardFilter />

            <main className="p-3">
                
                {/* 수용기관 현황 */}
                <SummaryCardList />
                
                {/* 위험 현황 */}
                <RiskSection />

                 {/* 일일 중점관찰대상자 */}
                <DailyObservationSection />

                {/* 일일 중점관찰대상자 */}
                <AccommodationSection />

            </main>

        </div>

    );

};

export default Dashboard1Page;