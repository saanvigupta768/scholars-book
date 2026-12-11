"use client";

import React, { useState, useEffect } from "react";
import {
  Wallet,
  IndianRupee,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  PlusCircle,
  TrendingUp,
  Check,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { tuitionService } from "@/lib/services/tuitionService";
import { walletService } from "@/lib/services/walletService";
import { TuitionAgreement, TutorWallet } from "@/lib/types";
import { formatTutorDisplayName, formatStudentDisplayName } from "@/lib/utils/displayCopy";

export default function TutorDashboardPage() {
  const [tuition, setTuition] = useState<TuitionAgreement | null>(null);
  const [wallet, setWallet] = useState<TutorWallet | null>(null);
  const [loading, setLoading] = useState(true);

  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState(15000);
  const [withdrawSuccessMsg, setWithdrawSuccessMsg] = useState<string | null>(null);
  const [withdrawLoading, setWithdrawLoading] = useState(false);

  const [editSessionModalOpen, setEditSessionModalOpen] = useState(false);
  const [selectedSessionNum, setSelectedSessionNum] = useState(12);
  const [editTopic, setEditTopic] = useState("Moving Coil Galvanometer & Term Review");
  const [editRemarks, setEditRemarks] = useState("Practiced conversion to voltmeter/ammeter with board numericals.");
  const [editRating, setEditRating] = useState(5);
  const [editStatus, setEditStatus] = useState<"scheduled" | "completed" | "cancelled">("completed");
  const [sessionSaveSuccess, setSessionSaveSuccess] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [tuitionData, walletData] = await Promise.all([
      tuitionService.getTuition("He0111ya-Ro2512Sh_"),
      walletService.getTutorWallet("He0111ya"),
    ]);
    setTuition(tuitionData);
    setWallet(walletData);
    setLoading(false);
  };

  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet) return;
    setWithdrawLoading(true);
    const res = await walletService.requestWithdrawal("He0111ya", withdrawAmount);
    setWithdrawLoading(false);

    if (res.success) {
      setWithdrawSuccessMsg(res.message);
      setTimeout(() => {
        setWithdrawSuccessMsg(null);
        setWithdrawModalOpen(false);
        loadData();
      }, 1500);
    }
  };

  const handleSaveSessionLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tuition) return;

    await tuitionService.updateSessionLog(tuition.tuitionId, selectedSessionNum, {
      topic: editTopic,
      tutorRemarks: editRemarks,
      rating: editRating,
      status: editStatus,
    });

    setSessionSaveSuccess(true);
    setTimeout(() => {
      setSessionSaveSuccess(false);
      setEditSessionModalOpen(false);
      loadData();
    }, 1200);
  };

  if (loading || !tuition || !wallet) {
    return (
      <div className="min-h-screen pt-32 pb-16 px-4 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-platinum/40 border-t-lavender rounded-full animate-spin" />
          <span className="font-mono text-xs text-lavender uppercase tracking-wider">
            Loading Faculty Register...
          </span>
        </div>
      </div>
    );
  }

  const displayTutor = formatTutorDisplayName(tuition.tutorName);
  const displayStudent = formatStudentDisplayName(tuition.studentName);

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Profile Header */}
      <div className="p-6 sm:p-8 rounded-4xl mocha-surface metallic-border-frame flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-lavender text-mocha-ink font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-mocha-ink" />
              Police &amp; KYC Verified Faculty [Demo]
            </span>
            <span className="font-mono text-xs text-platinum/85">
              Tutor ID: <strong className="text-lavender">He0111ya</strong>
            </span>
          </div>

          <h1 className="headline-chunky text-2xl sm:text-3xl text-platinum">
            {displayTutor}
          </h1>

          <p className="text-xs sm:text-sm text-platinum/85">
            M.Sc. Applied Physics (Demo Institute) • Teaching CBSE &amp; ICSE Class XI–XII • Working Radius A
          </p>
        </div>

        {/* Profile Completeness Pill */}
        <div className="p-4 rounded-3xl bg-mocha-deep/75 border border-platinum/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-lavender flex items-center justify-center font-mono font-medium text-lavender text-sm">
            100%
          </div>
          <div className="text-left">
            <span className="font-mono text-[10px] uppercase tracking-wider text-lavender font-medium block">
              Profile Complete [Demo]
            </span>
            <span className="text-[11px] text-platinum/85">
              All 5 Audit Checks Approved
            </span>
          </div>
        </div>
      </div>

      {/* Wallet Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card variant="platinum" padding="md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider">
              Available to Withdraw [Demo]
            </span>
            <Wallet className="w-4 h-4 text-mocha-ink" />
          </div>
          <div className="font-display text-3xl text-mocha-ink">
            ₹{wallet.availableBalance.toLocaleString("en-IN")}
          </div>
          <div className="mt-3">
            <Button
              variant="lavender"
              size="sm"
              className="w-full py-1.5 text-xs"
              onClick={() => setWithdrawModalOpen(true)}
              rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              Withdraw Earnings
            </Button>
          </div>
        </Card>

        <Card variant="platinum" padding="md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider">
              Pending Clearance [Demo]
            </span>
            <Clock className="w-4 h-4 text-mocha-ink" />
          </div>
          <div className="font-display text-3xl text-mocha-ink">
            ₹{wallet.pendingClearance.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-mocha-shade mt-2 font-mono">
            Pending parent sign-off confirmation
          </p>
        </Card>

        <Card variant="platinum" padding="md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider">
              Lifetime Payout [Demo]
            </span>
            <TrendingUp className="w-4 h-4 text-mocha-ink" />
          </div>
          <div className="font-display text-3xl text-mocha-ink">
            ₹{wallet.lifetimeEarnings.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-mocha-shade mt-2 font-mono">
            48 verified lessons delivered [Demo]
          </p>
        </Card>

        <Card variant="platinum" padding="md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider">
              Registered Bank Account
            </span>
            <IndianRupee className="w-4 h-4 text-mocha-ink" />
          </div>
          <div className="font-mono text-sm font-medium text-mocha-ink">
            Demo Bank (A/C: XXXXXX4512)
          </div>
          <p className="text-[11px] text-mocha-shade mt-2 font-mono flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> UPI: mentor.demo@okbank
          </p>
        </Card>
      </div>

      {/* Active Tuition & Student Register */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card variant="platinum" padding="lg" tilt={false}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-mocha/15 gap-4 mb-5">
              <div>
                <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider block">
                  Enrolled Student Tuition [Demo]
                </span>
                <h2 className="font-display text-xl sm:text-2xl text-mocha-ink">
                  Tuition ID: {tuition.tuitionId}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="lavender"
                  size="sm"
                  onClick={() => setEditSessionModalOpen(true)}
                  leftIcon={<PlusCircle className="w-4 h-4" />}
                >
                  Log Session #12
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Student:</span>
                <span className="font-display text-mocha-ink text-base">{displayStudent}</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">Parent: Guardian A. (Demo)</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Rate Structure:</span>
                <span className="font-display text-mocha-ink text-base">₹1,500 / hr</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">₹18,000 / 12 classes</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20">
                <span className="font-mono text-[10px] uppercase text-mocha-shade block">Syllabus Completion:</span>
                <span className="font-display text-mocha-ink text-base">91.6% [Demo]</span>
                <span className="text-[11px] font-mono text-mocha-shade block mt-0.5">11 of 12 logged</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-mocha/20 bg-platinum-highlight/70">
              <table className="w-full text-left text-xs">
                <thead className="bg-lavender/65 text-mocha-ink font-mono uppercase text-[11px] border-b border-mocha/20">
                  <tr>
                    <th className="p-3.5">#</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5">Topics Covered</th>
                    <th className="p-3.5">My Pedagogical Observations</th>
                    <th className="p-3.5">Sign-Off</th>
                    <th className="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mocha/15">
                  {tuition.sessions.map((sess) => (
                    <tr key={sess.sessionNumber} className="hover:bg-lavender/30 transition-colors">
                      <td className="p-3.5 font-mono font-medium text-mocha-ink">
                        #{sess.sessionNumber}
                      </td>
                      <td className="p-3.5 whitespace-nowrap font-mono text-mocha-ink">
                        {sess.date}
                      </td>
                      <td className="p-3.5 font-medium text-mocha-ink max-w-[180px]">
                        {sess.topic}
                      </td>
                      <td className="p-3.5 text-mocha-shade italic max-w-[220px]">
                        &ldquo;{sess.tutorRemarks}&rdquo;
                      </td>
                      <td className="p-3.5 whitespace-nowrap font-mono">
                        {sess.parentSignOff ? (
                          <span className="text-mocha-ink font-medium">✓ Signed Off</span>
                        ) : (
                          <span className="text-mocha-shade font-medium">Pending Parent</span>
                        )}
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSessionNum(sess.sessionNumber);
                            setEditTopic(sess.topic);
                            setEditRemarks(sess.tutorRemarks);
                            setEditRating(sess.rating);
                            setEditStatus(sess.status);
                            setEditSessionModalOpen(true);
                          }}
                          className="text-mocha-ink hover:underline font-mono text-[11px] font-medium focus-on-platinum"
                        >
                          Edit Log
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right Column: Recent Wallet Transactions */}
        <div className="lg:col-span-4 space-y-6">
          <Card variant="platinum" padding="md">
            <div className="flex items-center justify-between pb-3 border-b border-mocha/15 mb-3">
              <span className="font-mono text-xs uppercase font-medium text-mocha-ink">
                Recent Wallet Ledger
              </span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink">
                Mock
              </span>
            </div>

            <div className="space-y-3">
              {wallet.transactions.map((txn) => (
                <div
                  key={txn.id}
                  className="p-3 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-mocha-shade">{txn.date}</span>
                    <span className="font-mono font-medium text-mocha-ink">
                      {txn.type === "credit" ? "+" : "-"}₹{txn.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="text-mocha-ink font-medium text-xs leading-tight">
                    {txn.description}
                  </p>
                  <div className="text-[10px] font-mono text-mocha-shade flex items-center justify-between pt-1 border-t border-mocha/15">
                    <span>ID: {txn.id}</span>
                    <span className="capitalize text-mocha-ink font-medium">{txn.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* MODAL: Withdraw Funds */}
      <Modal
        isOpen={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        title="Withdraw Educator Earnings"
        description="Select withdrawal amount to transfer from platform wallet to your verified bank account."
      >
        {withdrawSuccessMsg ? (
          <div className="p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-mocha-ink mx-auto" />
            <h4 className="font-display text-xl text-mocha-ink">
              Withdrawal Initiated (Mock)
            </h4>
            <p className="text-xs text-mocha-shade">{withdrawSuccessMsg}</p>
          </div>
        ) : (
          <form onSubmit={handleWithdrawal} className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs space-y-1 text-mocha-ink">
              <div className="flex justify-between">
                <span className="text-mocha-shade">Available Balance:</span>
                <span className="font-mono font-medium">₹{wallet.availableBalance.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mocha-shade">Destination Bank:</span>
                <span className="font-mono font-medium">Demo Bank (XXXXXX4512)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mocha-shade">Settlement Type:</span>
                <span className="font-mono font-medium">UPI / NEFT</span>
              </div>
            </div>

            <Input
              label="Withdrawal Amount (₹)"
              type="number"
              max={wallet.availableBalance}
              min={1000}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(Number(e.target.value))}
              helperText={`Maximum permissible: ₹${wallet.availableBalance.toLocaleString("en-IN")}`}
              required
            />

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="outline-dark" size="sm" type="button" onClick={() => setWithdrawModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="lavender" size="sm" type="submit" isLoading={withdrawLoading}>
                Confirm Withdrawal
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* MODAL: Log/Edit Scholar's Book Session */}
      <Modal
        isOpen={editSessionModalOpen}
        onClose={() => setEditSessionModalOpen(false)}
        title={`Log Scholar's Book Session #${selectedSessionNum}`}
        description="Record syllabus chapters covered and pedagogical notes for parental sign-off."
      >
        {sessionSaveSuccess ? (
          <div className="p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-mocha-ink mx-auto" />
            <h4 className="font-display text-xl text-mocha-ink">
              Session Log Updated
            </h4>
            <p className="text-xs text-mocha-shade">
              Parent notified for sign-off. Milestone staged for secure payout.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSaveSessionLog} className="space-y-4">
            <Input
              label="Curriculum Topic Covered"
              value={editTopic}
              onChange={(e) => setEditTopic(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase font-medium text-mocha-ink block">
                Tutor Pedagogical Remarks &amp; Homework Assigned
              </label>
              <textarea
                rows={3}
                className="w-full p-3.5 rounded-2xl border border-mocha/25 bg-platinum-highlight text-mocha-ink text-sm focus:outline-none focus:border-mocha-ink focus:ring-2 focus:ring-mocha-ink/25"
                value={editRemarks}
                onChange={(e) => setEditRemarks(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Self Assessment Rating"
                options={[
                  { value: "5", label: "5 Stars (Excellent)" },
                  { value: "4", label: "4 Stars (Good Progress)" },
                  { value: "3", label: "3 Stars (Average)" },
                ]}
                value={String(editRating)}
                onChange={(e) => setEditRating(Number(e.target.value))}
              />

              <Select
                label="Session Status"
                options={[
                  { value: "completed", label: "Completed" },
                  { value: "scheduled", label: "Scheduled (Upcoming)" },
                ]}
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as "completed" | "scheduled" | "cancelled")}
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="outline-dark" size="sm" type="button" onClick={() => setEditSessionModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="lavender" size="sm" type="submit" rightIcon={<Check className="w-4 h-4" />}>
                Save to Scholar&apos;s Book
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
