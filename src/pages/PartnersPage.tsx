import { useEffect } from 'react';

import { Layout } from "@/components/Layout";
import { Partners } from "@/components/Partners";
import { TenderRFQ } from "@/components/partners/TenderRFQ";

export const PartnersPage = () => {
    
    // Scroll to top on component mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <Layout>
            <Partners />
            <TenderRFQ />
        </Layout>
    );
};

export default PartnersPage;
