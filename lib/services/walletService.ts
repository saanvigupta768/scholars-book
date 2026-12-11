// MOCK: Wallet & Financial Ledger Service
import { TutorWallet, WalletTransaction } from "@/lib/types";

// In-memory mock wallet for tutor He0111ya
const inMemoryTutorWallets: Map<string, TutorWallet> = new Map([
  [
    "He0111ya",
    {
      tutorId: "He0111ya",
      availableBalance: 32400,
      pendingClearance: 4500,
      lifetimeEarnings: 148000,
      transactions: [
        {
          id: "TXN-8921",
          date: "2026-11-16",
          description: "Session 11 Milestone Payout (He0111ya-Ro2512Sh_)",
          amount: 1500,
          type: "credit",
          status: "completed",
          tuitionId: "He0111ya-Ro2512Sh_",
        },
        {
          id: "TXN-8842",
          date: "2026-11-12",
          description: "Session 10 Milestone Payout (He0111ya-Ro2512Sh_)",
          amount: 1500,
          type: "credit",
          status: "completed",
          tuitionId: "He0111ya-Ro2512Sh_",
        },
        {
          id: "TXN-8799",
          date: "2026-11-09",
          description: "Weekly Test #3 Assessment Fee Allocation",
          amount: 600,
          type: "credit",
          status: "completed",
        },
        {
          id: "TXN-8650",
          date: "2026-11-02",
          description: "Bank Transfer to HDFC Bank (A/C: XXXXXX4512)",
          amount: 25000,
          type: "debit",
          status: "completed",
        },
        {
          id: "TXN-8511",
          date: "2026-10-25",
          description: "Sessions 1–5 Group Clearance",
          amount: 7500,
          type: "credit",
          status: "completed",
        },
      ],
    },
  ],
]);

export const walletService = {
  // MOCK: Get tutor wallet
  async getTutorWallet(tutorId: string): Promise<TutorWallet> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return (
      inMemoryTutorWallets.get(tutorId) || {
        tutorId,
        availableBalance: 24000,
        pendingClearance: 3000,
        lifetimeEarnings: 82000,
        transactions: [],
      }
    );
  },

  // MOCK: Request withdrawal
  async requestWithdrawal(
    tutorId: string,
    amount: number
  ): Promise<{ success: boolean; message: string; transaction?: WalletTransaction }> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const wallet = inMemoryTutorWallets.get(tutorId);
    if (!wallet) {
      return { success: false, message: "Wallet not found for tutor." };
    }

    if (amount <= 0 || amount > wallet.availableBalance) {
      return { success: false, message: "Invalid withdrawal amount or insufficient balance." };
    }

    wallet.availableBalance -= amount;

    const newTxn: WalletTransaction = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split("T")[0],
      description: `Withdrawal request to verified bank account`,
      amount,
      type: "debit",
      status: "processing",
    };

    wallet.transactions.unshift(newTxn);

    return {
      success: true,
      message: `Withdrawal request of ₹${amount.toLocaleString("en-IN")} submitted successfully to your registered bank account.`,
      transaction: newTxn,
    };
  },
};
