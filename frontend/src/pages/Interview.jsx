/**
 * Interview Simulator Page.
 * Full interview flow: topic selection → question → code editor → evaluation.
 * Matches AI_Interview_Simulator_Phase2.ipynb logic.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Send,
    Lightbulb,
    CheckCircle2,
    XCircle,
    ArrowLeft,
    RotateCcw,
    ChevronDown,
    Sparkles,
    Clock,
    BarChart3
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import ScoreRing from '../components/UI/ScoreRing';
import { SkeletonQuestion } from '../components/UI/Skeleton';
import { interviewAPI } from '../services/api';
import { addInterviewAttempt } from '../utils/storage';
import toast from 'react-hot-toast';

const TOPICS = ['arrays', 'linked-lists', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'stacks', 'queues', 'strings', 'recursion', 'hashing'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function Interview() {
    const navigate = useNavigate();
    const [step, setStep] = useState('setup'); // setup | question | result
    const [topic, setTopic] = useState('arrays');
    const [difficulty, setDifficulty] = useState('easy');
    const [loading, setLoading] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const [question, setQuestion] = useState(null);
    const [userCode, setUserCode] = useState('');
    const [result, setResult] = useState(null);
    const [hintData, setHintData] = useState(null);
    const [showHints, setShowHints] = useState(false);

    const startInterview = async () => {
        setLoading(true);
        try {
            const res = await interviewAPI.start(topic, difficulty);
            setSessionId(res.data.session_id);
            setQuestion(res.data.question);
            setStep('question');
            setUserCode('');
            setResult(null);
            setHintData(null);
            setShowHints(false);
            toast.success('Question generated!');
        } catch {
            // Error handled by interceptor
        } finally {
            setLoading(false);
        }
    };

    const submitCode = async () => {
        if (!userCode.trim()) {
            toast.error('Please write some code before submitting.');
            return;
        }
        setLoading(true);
        try {
            const res = await interviewAPI.submitCode(sessionId, userCode);
            setResult(res.data);
            setStep('result');

            // Save to localStorage
            addInterviewAttempt({
                topic,
                difficulty,
                score: res.data.evaluation?.score,
                correctness: res.data.evaluation?.correctness,
                newDifficulty: res.data.new_difficulty
            });

            toast.success('Code evaluated!');
        } catch {
            // Error handled by interceptor
        } finally {
            setLoading(false);
        }
    };

    const getHint = async () => {
        try {
            const res = await interviewAPI.getHint(sessionId);
            setHintData(res.data);
            setShowHints(true);
            toast('💡 Hint revealed!');
        } catch {
            // Error handled by interceptor
        }
    };

    const restart = () => {
        setStep('setup');
        setQuestion(null);
        setResult(null);
        setUserCode('');
        setHintData(null);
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
                    <h1 className="text-2xl font-bold">Interview Simulator</h1>
                    <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                        AI-powered coding interview with hints & code execution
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
                                <Sparkles className="w-5 h-5" style={{ color: 'var(--color-accent-primary)' }} />
                                Configure Interview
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
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${topic === t
                                                    ? 'text-white shadow-lg'
                                                    : 'hover:bg-[var(--color-bg-glass-hover)]'
                                                }`}
                                            style={{
                                                background: topic === t
                                                    ? 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-primary-hover))'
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
                                            style={{
                                                ringColor: difficulty === d ? (
                                                    d === 'easy' ? 'var(--color-accent-success)' :
                                                        d === 'medium' ? 'var(--color-accent-warning)' :
                                                            'var(--color-accent-danger)'
                                                ) : undefined
                                            }}
                                        >
                                            {d.charAt(0).toUpperCase() + d.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button
                                onClick={startInterview}
                                loading={loading}
                                icon={Play}
                                className="w-full"
                            >
                                Start Interview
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
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <span className={`badge badge-${question.difficulty}`}>
                                                {question.difficulty}
                                            </span>
                                            <span className="text-sm font-medium" style={{ color: 'var(--color-text-tertiary)' }}>
                                                {question.topic}
                                            </span>
                                        </div>
                                        <Button variant="secondary" onClick={getHint} icon={Lightbulb}>
                                            Get Hint {hintData ? `(${hintData.hints_remaining} left)` : ''}
                                        </Button>
                                    </div>

                                    <h3 className="text-lg font-semibold mb-3">{question.question}</h3>

                                    <div className="p-4 rounded-lg mb-4" style={{ background: 'var(--color-bg-tertiary)' }}>
                                        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                            <strong>Expected Approach:</strong> {question.expected_approach}
                                        </p>
                                    </div>

                                    {/* Test Cases */}
                                    {question.test_cases && (
                                        <div>
                                            <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                                                Test Cases:
                                            </p>
                                            <div className="space-y-2">
                                                {question.test_cases.map((tc, i) => (
                                                    <div key={i} className="flex gap-4 p-3 rounded-lg text-sm font-mono"
                                                        style={{ background: 'var(--color-bg-tertiary)' }}
                                                    >
                                                        <span>Input: {JSON.stringify(tc.input)}</span>
                                                        <span style={{ color: 'var(--color-accent-success)' }}>→ {JSON.stringify(tc.output)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </Card>

                                {/* Hint Panel */}
                                <AnimatePresence>
                                    {showHints && hintData && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                        >
                                            <Card hover={false} className="border-l-4" style={{ borderLeftColor: 'var(--color-accent-warning)' }}>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Lightbulb className="w-4 h-4" style={{ color: 'var(--color-accent-warning)' }} />
                                                    <span className="font-medium text-sm">Hint #{hintData.hint_level}</span>
                                                </div>
                                                <p style={{ color: 'var(--color-text-secondary)' }}>{hintData.hint}</p>
                                            </Card>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Code Editor */}
                                <Card hover={false}>
                                    <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                                        Your Solution
                                    </label>
                                    <textarea
                                        className="code-editor w-full"
                                        rows={12}
                                        value={userCode}
                                        onChange={e => setUserCode(e.target.value)}
                                        placeholder="def solution(*args):&#10;    # Write your code here&#10;    pass"
                                        spellCheck={false}
                                    />
                                    <div className="flex justify-end mt-4 gap-3">
                                        <Button variant="secondary" onClick={restart} icon={RotateCcw}>
                                            New Question
                                        </Button>
                                        <Button onClick={submitCode} loading={loading} icon={Send}>
                                            Submit Code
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
                            <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                                New difficulty: <span className={`badge badge-${result.new_difficulty}`}>{result.new_difficulty}</span>
                            </p>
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

                        {/* Execution Results */}
                        <Card hover={false}>
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <Play className="w-4 h-4" />
                                Test Case Results
                            </h3>
                            <div className="space-y-2">
                                {result.execution_result?.map((tc, i) => (
                                    <div key={i} className="p-3 rounded-lg text-sm"
                                        style={{ background: 'var(--color-bg-tertiary)' }}
                                    >
                                        {tc.error ? (
                                            <div className="font-mono text-xs" style={{ color: 'var(--color-accent-danger)' }}>
                                                {tc.error}
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono">
                                                    Input: {JSON.stringify(tc.input)} → Got: {JSON.stringify(tc.got)}
                                                </span>
                                                {tc.passed ? (
                                                    <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--color-accent-success)' }} />
                                                ) : (
                                                    <XCircle className="w-4 h-4" style={{ color: 'var(--color-accent-danger)' }} />
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Mistakes & Suggestions */}
                        {result.evaluation?.mistakes?.length > 0 && (
                            <Card hover={false}>
                                <h3 className="font-semibold mb-3" style={{ color: 'var(--color-accent-danger)' }}>
                                    Mistakes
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

                        {/* Actions */}
                        <div className="flex justify-center gap-4">
                            <Button variant="secondary" onClick={restart} icon={RotateCcw}>
                                New Interview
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
