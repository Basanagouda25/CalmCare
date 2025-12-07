import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const CalmTales: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { t } = useLanguage();
    return (
        <div className="glass-card p-6 rounded-2xl">
            <button onClick={onBack} className="mb-4 text-primary font-semibold">{t('tool_back_to_tools')}</button>
            <h2 className="text-2xl font-bold mb-2">{t('tool_tale_library_title')}</h2>
            <p className="text-muted-foreground">{t('tool_tale_library_desc')}</p>
            <div className="mt-4 text-sm text-muted-foreground">{t('tool_tale_library_placeholder') || 'Calm tale library placeholder.'}</div>
        </div>
    );
};

export default CalmTales;
