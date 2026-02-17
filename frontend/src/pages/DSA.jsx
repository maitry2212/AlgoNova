/**
 * DSA Practice Page.
 * Quick practice with evaluation and weakness analysis.
 * Matches basic_DSA.ipynb logic.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Send,
    ArrowLeft,
    RotateCcw,
    Sparkles,
    Target,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Clock,
    BarChart3,
    Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import ScoreRing from '../components/UI/ScoreRing';
import { SkeletonQuestion } from '../components/UI/Skeleton';
import { dsaAPI } from '../services/api';
import { addDSAAttempt } from '../utils/storage';
import toast from 'react-hot-toast';

const TOPICS = ['arrays', 'linked-lists', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'stacks', 'queues', 'strings', 'recursion', 'hashing'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function DSA() {
    const navigate = useNavigate();
    const [step, setStep] = useState('setup'); // setup | question | result
    const [topic, setTopic] = useState('arrays');
    const [difficulty, setDifficulty] = useState('easy');
    const [loading, setLoading] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const [question, setQuestion] = useState(null);
    const [userAnswer, setUserAnswer] = useState('');
    const [result, setResult] = useState(null);
    const [weakness, setWeakness] = useState(null);
    const [weaknessLoading, setWeaknessLoading] = useState(false);

    const startPractice = async () => {
        setLoading(true);
        try {
            const res = await dsaAPI.start(topic, difficulty);
            setSessionId(res.data.session_id);
            setQuestion(res.data.question);
            setStep('question');
            setUserAnswer('');
            setResult(null);
            setWeakness(null);
            toast.success('Question generated!');
        } catch {
            // Error handled by interceptor
        } finally {
            setLoading(false);
        }
    };

    const submitAnswer = async () => {
        if (!userAnswer.trim()) {
            toast.error('Please write your solution before submitting.');
            return;
        }
        setLoading(true);
        try {
            const res = await dsaAPI.submitAnswer(sessionId, userAnswer);
            setResult(res.data);
            setStep('result');

            // Save to localStorage
            addDSAAttempt({
                topic,
                difficulty,
                score: res.data.evaluation?.score,
                correctness: res.data.evaluation?.correctness
            });

            toast.success('Answer evaluated!');
        } catch {
            // Error handled by interceptor
        } finally {
            setLoading(false);
        }
    };

    const analyzeWeakness = async () => {
        setWeaknessLoading(true);
        try {
            const res = await dsaAPI.analyzeWeakness(sessionId);
            setWeakness(res.data);
            toast.success('Weakness analysis complete!');
        } catch {
            // Error handled by interceptor
        } finally {
            setWeaknessLoading(false);
        }
    };

    const restart = () => {
        setStep('setup');
        setQuestion(null);
        setResult(null);
        setUserAnswer('');
        setWeakness(null);
        setSessionId(null);
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => navigate('/')}
                    className="p-2 rounded-lg hover:bg-[var(--color-bg-glass-hover)] transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold">DSA Practice</h1>
                    <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                        Quick practice with AI evaluation & weakness analysis
                    </p>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {/* ===== SETUP STEP ===== */}
                {step === 'setup' && (
                    <motion.div
                        key="setup"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        <Card hover={false} className="mb-6">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Target className="w-5 h-5" style={{ color: 'var(--color-accent-secondary)' }} />
                                Configure Practice
                            </h2>

                            {/* Topic Selection */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                                    Select Topic
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {TOPICS.map(t => (
                                        <button
                                            key={t}
                                            onClick={() => setTopic(t)}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all`}
                                            style={{
                                                background: topic === t
                                                    ? 'linear-gradient(135deg, var(--color-accent-secondary), #0891b2)'
                                                    : 'var(--color-bg-glass)',
                                                border: `1px solid ${topic === t ? 'transparent' : 'var(--color-border-default)'}`,
                                                color: topic === t ? 'white' : 'var(--color-text-secondary)'
                                            }}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Difficulty Selection */}
                            <div className="mb-8">
                                <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                                    Difficulty Level
                                </label>
                                <div className="flex gap-3">
                                    {DIFFICULTIES.map(d => (
                                        <button
                                            key={d}
                                            onClick={() => setDifficulty(d)}
                                            className={`badge badge-${d} cursor-pointer text-sm px-6 py-2 transition-all ${difficulty === d ? 'ring-2 ring-offset-2 ring-offset-[var(--color-bg-primary)]' : 'opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            {d.charAt(0).toUpperCase() + d.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button
                                onClick={startPractice}
                                loading={loading}
                                icon={Play}
                                className="w-full"
                            >
                                Start Practice
                            </Button>
                        </Card>
                    </motion.div>
                )}

                {/* ===== QUESTION STEP ===== */}
                {step === 'question' && (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                    >
                        {loading ? (
                            <SkeletonQuestion />
                        ) : question ? (
                            <div className="space-y-6">
                                {/* Question Card */}
                                <Card hover={false}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className={`badge badge-${question.difficulty}`}>
                                            {question.difficulty}
                                        </span>
                                        <span className="text-sm font-medium" style={{ color: 'var(--color-text-tertiary)' }}>
                                            {question.topic}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-semibold mb-4">{question.question}</h3>

                                    <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-tertiary)' }}>
                                        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                            <strong>Expected Approach:</strong> {question.expected_approach}
                                        </p>
                                    </div>
                                </Card>

                                {/* Code Editor */}
                                <Card hover={false}>
                                    <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                                        Your Solution
                                    </label>
                                    <textarea
                                        className="code-editor w-full"
                                        rows={12}
                                        value={userAnswer}
                                        onChange={e => setUserAnswer(e.target.value)}
                                        placeholder="def solution(*args):&#10;    # Write your code here&#10;    pass"
                                        spellCheck={false}
                                    />
                                    <div className="flex justify-end mt-4 gap-3">
                                        <Button variant="secondary" onClick={restart} icon={RotateCcw}>
                                            New Question
                                        </Button>
                                        <Button onClick={submitAnswer} loading={loading} icon={Send}>
                                            Submit Answer
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        ) : null}
                    </motion.div>
                )}

                {/* ===== RESULT STEP ===== */}
                {step === 'result' && result && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                    >
                        {/* Score Overview */}
                        <Card hover={false} className="text-center">
                            <div className="flex items-center justify-center mb-4">
                                <ScoreRing score={result.evaluation?.score || 0} size={120} />
                            </div>
                            <div className="flex items-center justify-center gap-2 mb-2">
                                {result.evaluation?.correctness ? (
                                    <CheckCircle2 className="w-6 h-6" style={{ color: 'var(--color-accent-success)' }} />
                                ) : (
                                    <XCircle className="w-6 h-6" style={{ color: 'var(--color-accent-danger)' }} />
                                )}
                                <span className="text-xl font-bold">
                                    {result.evaluation?.correctness ? 'Correct!' : 'Incorrect'}
                                </span>
                            </div>
                        </Card>

                        {/* Complexity Analysis */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card hover={false}>
                                <div className="flex items-center gap-2 mb-2">
                                    <Clock className="w-4 h-4" style={{ color: 'var(--color-accent-secondary)' }} />
                                    <span className="font-medium text-sm">Time Complexity</span>
                                </div>
                                <p className="text-2xl font-bold font-mono">{result.evaluation?.time_complexity}</p>
                            </Card>
                            <Card hover={false}>
                                <div className="flex items-center gap-2 mb-2">
                                    <BarChart3 className="w-4 h-4" style={{ color: 'var(--color-accent-primary)' }} />
                                    <span className="font-medium text-sm">Space Complexity</span>
                                </div>
                                <p className="text-2xl font-bold font-mono">{result.evaluation?.space_complexity}</p>
                            </Card>
                        </div>

                        {/* Mistakes */}
                        {result.evaluation?.mistakes?.length > 0 && (
                            <Card hover={false}>
                                <h3 className="font-semibold mb-3" style={{ color: 'var(--color-accent-danger)' }}>
                                    Mistakes Found
                                </h3>
                                <ul className="space-y-2">
                                    {result.evaluation.mistakes.map((m, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                            <XCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-accent-danger)' }} />
                                            {m}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        )}

                        {/* Improvement Suggestions */}
                        {result.evaluation?.improvement_suggestions?.length > 0 && (
                            <Card hover={false}>
                                <h3 className="font-semibold mb-3" style={{ color: 'var(--color-accent-success)' }}>
                                    Improvement Suggestions
                                </h3>
                                <ul className="space-y-2">
                                    {result.evaluation.improvement_suggestions.map((s, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                            <Sparkles className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-accent-success)' }} />
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        )}

                        {/* Weakness Analysis */}
                        <Card hover={false}>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold flex items-center gap-2">
                                    <Search className="w-4 h-4" style={{ color: 'var(--color-accent-warning)' }} />
                                    Weakness Analysis
                                </h3>
                                <Button
                                    variant="secondary"
                                    onClick={analyzeWeakness}
                                    loading={weaknessLoading}
                                    icon={AlertTriangle}
                                >
                                    Analyze Weaknesses
                                </Button>
                            </div>

                            {weakness && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <div className="mb-4">
                                        <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                                            Weak Topics:
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {weakness.weak_topics.map((t, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full text-sm font-medium"
                                                    style={{
                                                        background: 'rgba(239, 68, 68, 0.1)',
                                                        color: 'var(--color-accent-danger)',
                                                        border: '1px solid rgba(239, 68, 68, 0.2)'
                                                    }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-lg" style={{ background: 'var(--color-bg-tertiary)' }}>
                                        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                            <strong>Recommended Focus:</strong> {weakness.recommended_focus}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </Card>

                        {/* Actions */}
                        <div className="flex justify-center gap-4">
                            <Button variant="secondary" onClick={restart} icon={RotateCcw}>
                                New Practice
                            </Button>
                            <Button onClick={() => navigate('/')} icon={ArrowLeft}>
                                Back to Dashboard
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
