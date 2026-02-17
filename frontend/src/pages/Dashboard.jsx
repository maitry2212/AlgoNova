/**
 * Dashboard Page - Landing page with stats cards and navigation.
 * Premium glassmorphism design inspired by Linear.app & Vercel.
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Brain,
    Code2,
    Trophy,
    TrendingUp,
    Clock,
    Zap,
    ArrowRight,
    Activity
} from 'lucide-react';
import Card from '../components/UI/Card';
import { getStats, getInterviewHistory, getDSAHistory } from '../utils/storage';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalSessions: 0,
        interviewSessions: 0,
        dsaSessions: 0,
        avgScore: 0,
        recentActivity: []
    });

    useEffect(() => {
        setStats(getStats());
    }, []);

    const statCards = [
        {
            label: 'Total Sessions',
            value: stats.totalSessions,
            icon: Activity,
            color: 'var(--color-brand-primary)',
            bgGradient: 'from-brand-primary/10 to-transparent'
        },
        {
            label: 'Interview Rounds',
            value: stats.interviewSessions,
            icon: Brain,
            color: 'var(--color-brand-secondary)',
            bgGradient: 'from-brand-secondary/10 to-transparent'
        },
        {
            label: 'DSA Practiced',
            value: stats.dsaSessions,
            icon: Code2,
            color: 'var(--color-brand-success)',
            bgGradient: 'from-brand-success/10 to-transparent'
        },
        {
            label: 'Avg Score',
            value: `${stats.avgScore}/10`,
            icon: Trophy,
            color: 'var(--color-brand-warning)',
            bgGradient: 'from-brand-warning/10 to-transparent'
        }
    ];

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            {/* Hero Section */}
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <motion.div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                    style={{
                        background: 'rgba(139, 92, 246, 0.1)',
                        border: '1px solid var(--color-brand-primary)'
                    }}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Zap className="w-4 h-4" style={{ color: 'var(--color-brand-primary)' }} />
                    <span className="text-sm font-medium" style={{ color: 'var(--color-brand-primary)' }}>
                        AI-Powered Practice
                    </span>
                </motion.div>

                <h1 className="text-5xl font-bold mb-4 tracking-tight">
                    <span className="gradient-text">AlgoNova</span>
                </h1>
                <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--color-content-secondary)' }}>
                    Master Data Structures & Algorithms with AI-powered interview simulation
                    and personalized practice sessions.
                </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {statCards.map((stat) => (
                    <motion.div key={stat.label} variants={item}>
                        <Card hover className="relative overflow-hidden">
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-50`} />
                            <div className="relative">
                                <div className="flex items-center justify-between mb-3">
                                    <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                                    <TrendingUp className="w-4 h-4" style={{ color: 'var(--color-content-tertiary)' }} />
                                </div>
                                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                                <div className="text-sm" style={{ color: 'var(--color-content-secondary)' }}>
                                    {stat.label}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Action Cards */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {/* Interview Simulator Card */}
                <motion.div variants={item}>
                    <Card
                        className="group relative overflow-hidden"
                        onClick={() => navigate('/interview')}
                        glow
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
                            style={{ background: 'var(--color-accent-primary)', filter: 'blur(60px)' }}
                        />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-xl bg-brand-primary/10 border border-brand-primary/20">
                                    <Brain className="w-6 h-6" style={{ color: 'var(--color-brand-primary)' }} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">Interview Simulator</h2>
                                    <p className="text-sm" style={{ color: 'var(--color-content-tertiary)' }}>
                                        Full simulation with hints & code execution
                                    </p>
                                </div>
                            </div>

                            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                                Practice with AI-generated DSA questions. Get progressive hints,
                                execute your code against test cases, and receive detailed evaluations
                                with adaptive difficulty.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {['Code Execution', 'Progressive Hints', 'Auto Difficulty'].map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium"
                                        style={{
                                            background: 'rgba(139, 92, 246, 0.1)',
                                            color: 'var(--color-accent-primary)',
                                            border: '1px solid rgba(139, 92, 246, 0.15)'
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 font-medium" style={{ color: 'var(--color-accent-primary)' }}>
                                Start Interview
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* DSA Practice Card */}
                <motion.div variants={item}>
                    <Card
                        className="group relative overflow-hidden"
                        onClick={() => navigate('/dsa')}
                        glow
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
                            style={{ background: 'var(--color-accent-secondary)', filter: 'blur(60px)' }}
                        />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-xl" style={{
                                    background: 'rgba(6, 182, 212, 0.15)',
                                    border: '1px solid rgba(6, 182, 212, 0.2)'
                                }}>
                                    <Code2 className="w-6 h-6" style={{ color: 'var(--color-accent-secondary)' }} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">DSA Practice</h2>
                                    <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                                        Quick practice with weakness analysis
                                    </p>
                                </div>
                            </div>

                            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                                Get focused DSA questions, submit your solutions for AI evaluation,
                                and discover your weak topics with personalized recommendations.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {['Quick Practice', 'AI Evaluation', 'Weakness Analysis'].map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium"
                                        style={{
                                            background: 'rgba(6, 182, 212, 0.1)',
                                            color: 'var(--color-accent-secondary)',
                                            border: '1px solid rgba(6, 182, 212, 0.15)'
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 font-medium" style={{ color: 'var(--color-accent-secondary)' }}>
                                Start Practice
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>

            {/* Recent Activity */}
            {stats.recentActivity.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5" style={{ color: 'var(--color-text-tertiary)' }} />
                        Recent Activity
                    </h3>
                    <Card hover={false}>
                        <div className="space-y-3">
                            {stats.recentActivity.map((activity, i) => (
                                <div key={i} className="flex items-center justify-between py-2 border-b"
                                    style={{ borderColor: 'var(--color-border-default)' }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full"
                                            style={{
                                                background: activity.score >= 7
                                                    ? 'var(--color-accent-success)'
                                                    : activity.score >= 4
                                                        ? 'var(--color-accent-warning)'
                                                        : 'var(--color-accent-danger)'
                                            }}
                                        />
                                        <span className="text-sm">{activity.topic || 'Practice'}</span>
                                        <span className={`badge badge-${activity.difficulty || 'easy'}`}>
                                            {activity.difficulty || 'easy'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-medium">
                                            Score: {activity.score ?? '-'}/10
                                        </span>
                                        <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                                            {activity.timestamp
                                                ? new Date(activity.timestamp).toLocaleDateString()
                                                : '-'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}
