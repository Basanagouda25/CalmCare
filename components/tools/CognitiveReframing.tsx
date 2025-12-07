import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const CognitiveReframing: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { t } = useLanguage();
    return (
        <div className="glass-card p-6 rounded-2xl">
            <button onClick={onBack} className="mb-4 text-primary font-semibold">{t('tool_back_to_tools')}</button>
            <h2 className="text-2xl font-bold mb-2">{t('tools_reframing_title')}</h2>
            <p className="text-muted-foreground">{t('tools_reframing_desc')}</p>
            <div className="mt-4 text-sm text-muted-foreground">{t('tools_reframing_placeholder') || 'Interactive cognitive reframing exercise placeholder.'}</div>
        </div>
    );
};

export default CognitiveReframing;
