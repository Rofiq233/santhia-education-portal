
"use client";
import { useState } from "react";
import Link from "next/link";
const institutions = [
    {
        id: 1,
        name: "সাঁথিয়া সরকারি পাইলট উচ্চ বিদ্যালয়",
        type: "মাধ্যমিক বিদ্যালয়",
        location: "সাঁথিয়া পৌরসভা",
        eiin: "১২৫০০১",
        union: "সাঁথিয়া পৌরসভা",
        ward: "ওয়ার্ড ১"

    },
    {
        id: 2,
        name: "সাঁথিয়া সরকারি কলেজ",
        type: "কলেজ",
        location: "সাঁথিয়া পৌরসভা",
        eiin: "১২৫০০২",
        union: "সাঁথিয়া পৌরসভা",
        ward: "ওয়ার্ড ২"
    },
    {
        id: 3,
        name: "সাঁথিয়া দারুল উলুম মাদ্রাসা",
        type: "মাদ্রাসা",
        location: "সাঁথিয়া",
        eiin: "১২৫০০৩",
        union: "সাঁথিয়া পৌরসভা",
        ward: "ওয়ার্ড ৩"
    },
];

export default function InstitutionsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedType, setSelectedType] = useState("সকল প্রতিষ্ঠানের ধরন");

    const [selectedUnion, setSelectedUnion] = useState("সকল ইউনিয়ন");

    const [selectedWard, setSelectedWard] = useState("সকল ওয়ার্ড");

    const unions = [
        "সাঁথিয়া পৌরসভা",
        "নাগডেমড়া",
        "ধুলাউড়ি",
        "কাশিনাথপুর",
        "করমজা",
        "ক্ষেতুপাড়া",
        "গৌরীগ্রাম",
        "ধোপাদহ",
        "ভুলবাড়িয়া",
        "আর-আতাইকুলা",
    ];
    const wards = [
        "ওয়ার্ড ১",
        "ওয়ার্ড ২",
        "ওয়ার্ড ৩",
        "ওয়ার্ড ৪",
        "ওয়ার্ড ৫",
        "ওয়ার্ড ৬",
        "ওয়ার্ড ৭",
        "ওয়ার্ড ৮",
        "ওয়ার্ড ৯",
    ];
    const filteredInstitutions = institutions.filter((institution) => {
        const matchesSearch = institution.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesType =
            selectedType === "সকল প্রতিষ্ঠানের ধরন" ||
            institution.type === selectedType;
        const matchesUnion =
            selectedUnion === "সকল ইউনিয়ন" ||
            institution.union === selectedUnion;

        const matchesWard =
            selectedWard === "সকল ওয়ার্ড" ||
            institution.ward === selectedWard;
        return (
            matchesSearch &&
            matchesType &&
            matchesUnion &&
            matchesWard
        );
    });
    return (
        <main className="min-h-screen bg-slate-50 px-5 py-16">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-10">
                    <p className="mb-3 text-sm font-semibold text-blue-700">
                        সাঁথিয়া শিক্ষা পোর্টাল
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                        সকল শিক্ষা প্রতিষ্ঠান
                    </h1>

                    <p className="mt-3 text-slate-600">
                        সাঁথিয়া উপজেলার সকল স্কুল, কলেজ, মাদ্রাসা ও
                        কিন্ডারগার্টেন প্রতিষ্ঠানের তথ্য এক জায়গায়।
                    </p>
                </div>


                {/* Search and Filter */}
                <div className="mb-10 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-2 lg:grid-cols-4">

                    {/* Search Input */}
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="প্রতিষ্ঠানের নাম লিখে খুঁজুন..."
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    />

                    {/* Institution Type */}
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="সকল প্রতিষ্ঠানের ধরন">সকল প্রতিষ্ঠানের ধরন</option>
                        <option value="মাধ্যমিক বিদ্যালয়">মাধ্যমিক বিদ্যালয়</option>
                        <option value="কলেজ">কলেজ</option>
                        <option value="মাদ্রাসা">মাদ্রাসা</option>
                        <option value="কিন্ডারগার্টেন">কিন্ডারগার্টেন</option>
                    </select>

                    {/* Union Dropdown */}
                    <select
                        value={selectedUnion}
                        onChange={(e) => {
                            setSelectedUnion(e.target.value);
                            setSelectedWard("সকল ওয়ার্ড");
                        }}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="সকল ইউনিয়ন">সকল ইউনিয়ন</option>

                        {unions.map((union) => (
                            <option key={union} value={union}>
                                {union}
                            </option>
                        ))}
                    </select>

                    {/* Ward Dropdown */}
                    <select
                        value={selectedWard}
                        onChange={(e) => setSelectedWard(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="সকল ওয়ার্ড">সকল ওয়ার্ড</option>

                        {wards.map((ward) => (
                            <option key={ward} value={ward}>
                                {ward}
                            </option>
                        ))}
                    </select>

                </div>


                {/* Institution Count */}
                <div className="mb-6">
                    <p className="text-sm text-slate-600">
                        প্রদর্শিত প্রতিষ্ঠান: {filteredInstitutions.length}টি
                    </p>
                </div>

                {/* Institution Cards */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {filteredInstitutions.length > 0 ? (
                        filteredInstitutions.map((institution) => (
                            <div
                                key={institution.id}
                                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    {institution.type}
                                </span>

                                <h2 className="mt-5 text-lg font-bold text-slate-900">
                                    {institution.name}
                                </h2>

                                <div className="mt-4 space-y-2 text-sm text-slate-600">
                                    <p>অবস্থান: {institution.location}</p>
                                    <p>EIIN: {institution.eiin}</p>
                                </div>

                                <Link
                                    href={`/institutions/${institution.id}`}
                                    className="mt-6 block w-full rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    বিস্তারিত দেখুন
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                            <h3 className="text-xl font-bold text-slate-800">
                                কোনো প্রতিষ্ঠান পাওয়া যায়নি!
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                অন্য নাম দিয়ে সার্চ করুন অথবা প্রতিষ্ঠানের ধরন পরিবর্তন করুন।
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </main>
    );
}
