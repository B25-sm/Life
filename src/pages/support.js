import LifeIonizerMXLSeriesProduct from "@/components/supportComponents/LifeIonizerMXLSeriesProduct";
import LifeIonizerMXLSeriesSpecification from "@/components/supportComponents/LifeIonizerMXLSeriesSpecification";
import OtherLifeIonizerProductManuals from "@/components/supportComponents/OtherLifeIonizerProductManuals";
import QuickInstallationGuides from "@/components/supportComponents/QuickInstallationGuides";
import WhatCanWeHelpYou from "@/components/supportComponents/WhatCanWeHelpYou";
import FilterReplacement from "@/components/supportComponents/filterReplacement";
import LifeIonizerInstallation from "@/components/supportComponents/lifeLonizerInstallation";
import SupportMisc from "@/components/supportComponents/supportmisc";

import supportStyles from '@/styles/supportStyles/support.module.css'
const support = () => {

    return (
        <div className={supportStyles.support_container}>
            <h1 style={{ color: '#fff' }}>Support Page</h1>
            <WhatCanWeHelpYou />
            <QuickInstallationGuides />
            <LifeIonizerMXLSeriesProduct />
            <OtherLifeIonizerProductManuals />
            <LifeIonizerMXLSeriesSpecification />
            <LifeIonizerInstallation />
            <FilterReplacement />
            <SupportMisc />
        </div>
    )
}

export default support;