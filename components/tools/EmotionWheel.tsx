import React from 'react';
import type { StressDataHook } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

const EmotionWheel: React.FC<{ onBack: () => void; stressDataHook?: StressDataHook }> = ({ onBack }) => {
    const { t } = useLanguage();
    return (
        <div className="glass-card p-6 rounded-2xl">
            <button onClick={onBack} className="mb-4 text-primary font-semibold">{t('tool_back_to_tools')}</button>
            <h2 className="text-2xl font-bold mb-2">{t('tools_emotion_wheel_title')}</h2>
            <p className="text-muted-foreground">{t('tools_emotion_wheel_desc')}</p>
            <div className="mt-4 text-sm text-muted-foreground">{t('tools_emotion_wheel_placeholder') || 'Emotion wheel placeholder.'}</div>
        </div>
    );
};

export default EmotionWheel;
