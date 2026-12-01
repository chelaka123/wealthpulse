'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  User,
  Camera,
  Mail,
  Briefcase,
  Github,
  Linkedin,
  Twitter,
  Save,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Upload,
} from 'lucide-react';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
];

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('Software Engineer & Creator');
  const [bio, setBio] = useState('Managing cash flows, loan acceleration, and long-term compound wealth.');
  const [currency, setCurrency] = useState('Rs.');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('https://github.com/chelaka123');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [twitterUrl, setTwitterUrl] = useState('');
  const [currentSavings, setCurrentSavings] = useState(15000);
  const [targetEmergencyFund, setTargetEmergencyFund] = useState(25000);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const json = await res.json();
          if (json.user) {
            setName(json.user.name || 'Chelaka Sanahas');
            setEmail(json.user.email || 'chelaka2009@gmail.com');
            setCurrency(json.user.currency || 'Rs.');
            if (json.user.avatarUrl) setAvatarUrl(json.user.avatarUrl);
            if (json.user.jobTitle) setJobTitle(json.user.jobTitle);
            if (json.user.bio) setBio(json.user.bio);
            if (json.user.githubUrl) setGithubUrl(json.user.githubUrl);
            if (json.user.linkedinUrl) setLinkedinUrl(json.user.linkedinUrl);
            if (json.user.twitterUrl) setTwitterUrl(json.user.twitterUrl);
            if (json.user.currentSavings) setCurrentSavings(json.user.currentSavings);
            if (json.user.targetEmergencyFund) setTargetEmergencyFund(json.user.targetEmergencyFund);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be under 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          currency,
          avatarUrl,
          jobTitle,
          bio,
          githubUrl,
          linkedinUrl,
          twitterUrl,
          currentSavings,
          targetEmergencyFund,
        }),
      });

      if (res.ok) {
        setSavedSuccess(true);
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
        router.refresh();
        setTimeout(() => setSavedSuccess(false), 3500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Personal Profile &amp; Settings
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Customize your avatar photo, preferred currency, social links, and bio
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full sm:w-auto justify-center flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all cool-button shrink-0"
        >
          {savedSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Saved Successfully!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 sm:space-y-8">
        {/* Profile Photo Card */}
        <div className="p-5 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-6">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Camera className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Profile Photo &amp; Avatar</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar Preview */}
            <div className="relative group shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-emerald-500/40 bg-slate-950 flex items-center justify-center shadow-xl shadow-emerald-500/10">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-extrabold text-emerald-400">
                    {name?.charAt(0).toUpperCase() || 'C'}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-[11px] font-semibold transition-opacity"
              >
                <Camera className="w-5 h-5 mb-1" />
                <span>Change Photo</span>
              </button>
            </div>

            {/* Upload & Preset Options */}
            <div className="space-y-3 flex-1 min-w-0 text-center sm:text-left w-full">
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 transition-all inline-flex items-center space-x-2"
                >
                  <Upload className="w-3.5 h-3.5 shrink-0" />
                  <span>Upload Photo from Device</span>
                </button>
                <p className="text-[11px] text-slate-500 mt-1">
                  Supports JPG, PNG, GIF or WebP (Max 2MB).
                </p>
              </div>

              {/* Preset avatars */}
              <div className="pt-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Or pick a ready avatar:
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  {AVATAR_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAvatarUrl(preset)}
                      className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all hover:scale-105 ${
                        avatarUrl === preset ? 'border-emerald-400 scale-105 ring-2 ring-emerald-500/30' : 'border-slate-700'
                      }`}
                    >
                      <img src={preset} alt="preset" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Identity & Basic Info Card */}
        <div className="p-5 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-5">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <User className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Personal Information</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Chelaka Sanahas"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  disabled
                  value={email}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-sm text-slate-400 outline-none cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">Professional Title</label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Software Engineer & Creator"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Active Currency Symbol
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none focus:border-emerald-500"
              >
                <option value="Rs.">Rs. — LKR (Sri Lankan Rupee)</option>
                <option value="LKR">LKR — Sri Lankan Rupee (Code)</option>
                <option value="$">$ — USD (US Dollar)</option>
                <option value="€">€ — EUR (Euro)</option>
                <option value="£">£ — GBP (British Pound)</option>
                <option value="₹">₹ — INR (Indian Rupee)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Short Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell visitors about your financial independence goals..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Social Media Accounts Card */}
        <div className="p-5 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-5">
          <div>
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Social Media Accounts &amp; Portfolio Links</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              These links appear on your website header and footer to showcase your portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center space-x-1.5">
                <Github className="w-3.5 h-3.5 text-white shrink-0" />
                <span>GitHub URL</span>
              </label>
              <input
                type="text"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/chelaka123"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-emerald-500 font-mono text-xs"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center space-x-1.5">
                <Linkedin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>LinkedIn URL</span>
              </label>
              <input
                type="text"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/chelaka"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-emerald-500 font-mono text-xs"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center space-x-1.5">
                <Twitter className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Twitter / X</span>
              </label>
              <input
                type="text"
                value={twitterUrl}
                onChange={(e) => setTwitterUrl(e.target.value)}
                placeholder="https://x.com/chelaka"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-emerald-500 font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* Emergency Fund & Savings Settings */}
        <div className="p-5 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-5">
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Emergency Fund &amp; Savings Targets</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Current Liquid Savings ({currency})
              </label>
              <input
                type="number"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(Number(e.target.value))}
                placeholder="15000"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none focus:border-emerald-500"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Target Emergency Fund ({currency})
              </label>
              <input
                type="number"
                value={targetEmergencyFund}
                onChange={(e) => setTargetEmergencyFund(Number(e.target.value))}
                placeholder="25000"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white font-mono outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2 cool-button"
          >
            <Save className="w-4 h-4 shrink-0" />
            <span>{saving ? 'Saving Profile...' : 'Save Profile & Update All Currencies'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
