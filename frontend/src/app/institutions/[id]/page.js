
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
export default function InstitutionDetailsPage() {
    const { id } = useParams();

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-16">
            <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-bold text-slate-800">
                    প্রতিষ্ঠানের বিস্তারিত
                </h1>

                <p className="mt-4 text-slate-600">
                    প্রতিষ্ঠানের আইডি: {id}
                </p>
                <Link
                    href="/institutions"
                    className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                    প্রতিষ্ঠানের তালিকায় ফিরে যান
                </Link>
            </div>
        </main>
    );
}
