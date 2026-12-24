
"use client";
import institutions from "../../../data/nstitutions";
import { useParams } from "next/navigation";
import teachers from "../../../data/teachers";
import Link from "next/link";
import { useState } from "react";
export default function InstitutionDetailsPage() {


    const { id } = useParams();
    const [selectedClass, setSelectedClass] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const teachersPerPage = 2;
    const [currentClassPage, setCurrentClassPage] = useState(1);

    const classesPerPage = 4;

    const institution = institutions.find(
        (item) => item.id === Number(id)
    );

    const institutionTeachers = teachers.filter(
        (teacher) => teacher.institutionId === Number(id)
    );


    const totalPages = Math.ceil(
        institutionTeachers.length / teachersPerPage
    );

    const indexOfLastTeacher = currentPage * teachersPerPage;

    const indexOfFirstTeacher = indexOfLastTeacher - teachersPerPage;

    const currentTeachers = institutionTeachers.slice(
        indexOfFirstTeacher,
        indexOfLastTeacher
    );



    const classes = institution.classes || [];

    const totalStudents = classes.reduce(
        (total, classItem) => total + classItem.students,
        0
    );

    const totalBoys = classes.reduce(
        (total, classItem) => total + classItem.boys,
        0
    );

    const totalGirls = classes.reduce(
        (total, classItem) => total + classItem.girls,
        0
    );

    const totalClassPages = Math.ceil(classes.length / classesPerPage);

    const indexOfLastClass = currentClassPage * classesPerPage;

    const indexOfFirstClass = indexOfLastClass - classesPerPage;

    const currentClasses = classes.slice(
        indexOfFirstClass,
        indexOfLastClass
    );


    if (!institution) {
        return <div className="p-10">প্রতিষ্ঠান পাওয়া যায়নি!</div>;
    }


    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-6xl">

                <Link
                    href="/institutions"
                    className="mb-6 inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                    ← প্রতিষ্ঠানের তালিকায় ফিরে যান
                </Link>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="bg-gradient-to-r from-blue-800 to-blue-600 px-6 py-10 text-white md:px-10">

                        <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium">
                            {institution.type}
                        </span>

                        <h1 className="mt-5 text-2xl font-bold md:text-4xl">
                            {institution.name}
                        </h1>

                        <p className="mt-3 text-sm text-blue-100">
                            EIIN: {institution.eiin}
                        </p>

                    </div>

                    <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 md:p-8">

                        <div>
                            <p className="text-sm text-slate-500">অবস্থান</p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {institution.location}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">ইউনিয়ন / পৌরসভা</p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {institution.union}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">ওয়ার্ড</p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {institution.ward}
                            </p>
                        </div>

                    </div>
                </div>


                {/* Student & Teacher Statistics */}
                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">

                    {/* Total Students */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                            👨‍🎓
                        </div>
                        <p className="text-3xl font-bold text-slate-900">{totalStudents}</p>
                        <p className="mt-2 text-sm font-medium text-slate-500">
                            মোট শিক্ষার্থী
                        </p>
                    </div>

                    {/* Boys */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl">
                            👦
                        </div>
                        <p className="text-3xl font-bold text-slate-900">{totalBoys}</p>
                        <p className="mt-2 text-sm font-medium text-slate-500">
                            ছাত্র
                        </p>
                    </div>

                    {/* Girls */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-2xl">
                            👧
                        </div>
                        <p className="text-3xl font-bold text-slate-900">{totalGirls}</p>
                        <p className="mt-2 text-sm font-medium text-slate-500">
                            ছাত্রী
                        </p>
                    </div>

                    {/* Total Classes */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
                            📚
                        </div>
                        <p className="text-3xl font-bold text-slate-900">{classes.length}</p>
                        <p className="mt-2 text-sm font-medium text-slate-500">
                            মোট শ্রেণি
                        </p>
                    </div>

                    {/* Total Teachers */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-2xl">
                            👨‍🏫
                        </div>
                        <p className="text-3xl font-bold text-slate-900">
                            {institutionTeachers.length}
                        </p>
                        <p className="mt-2 text-sm font-medium text-slate-500">
                            মোট শিক্ষক
                        </p>
                    </div>

                </div>
                {/* Teacher List Section */}
                <section className="mt-12">

                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-900">
                            শিক্ষকবৃন্দ
                        </h2>
                        <p className="mt-2 text-sm font-medium text-blue-700">
                            মোট {institutionTeachers.length} জন শিক্ষক
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                            এই প্রতিষ্ঠানের শিক্ষক ও শিক্ষিকাদের পরিচিতি।
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {currentTeachers.map((teacher) => (
                            <div
                                key={teacher.id}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >


                                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-4xl">

                                    {teacher.image ? (
                                        <img
                                            src={teacher.image}
                                            alt={teacher.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        "👨‍🏫"
                                    )}

                                </div>


                                <h3 className="mt-5 text-lg font-bold text-slate-900">
                                    {teacher.name}
                                </h3>

                                <p className="mt-2 text-sm font-semibold text-blue-700">
                                    {teacher.designation}
                                </p>

                                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">

                                    <p className="text-sm text-slate-600">
                                        <span className="font-semibold">বিষয়:</span>{" "}
                                        {teacher.subject}
                                    </p>

                                    <p className="text-sm text-slate-600">
                                        <span className="font-semibold">যোগ্যতা:</span>{" "}
                                        {teacher.qualification}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                    {totalPages > 1 && (
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

                            <button
                                onClick={() => setCurrentPage((prev) => prev - 1)}
                                disabled={currentPage === 1}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                পূর্ববর্তী
                            </button>

                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index + 1}
                                    onClick={() => setCurrentPage(index + 1)}
                                    className={`h-10 w-10 rounded-lg text-sm font-semibold transition ${currentPage === index + 1
                                        ? "bg-blue-700 text-white"
                                        : "border border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
                                        }`}
                                >
                                    {index + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                                disabled={currentPage === totalPages}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                পরবর্তী
                            </button>

                        </div>
                    )}


                    {institutionTeachers.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                            <p className="text-slate-500">
                                এই প্রতিষ্ঠানের শিক্ষকদের তথ্য এখনো যোগ করা হয়নি।
                            </p>
                        </div>
                    )}

                </section>


                {/* Class List Section */}
                <section className="mt-12">

                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-900">
                            শ্রেণিভিত্তিক শিক্ষার্থী
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            প্রতিষ্ঠানের প্রতিটি শ্রেণির শিক্ষার্থী সংখ্যা দেখুন।
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {currentClasses.map((classItem) => (

                            <div
                                key={classItem.id}
                                onClick={() => setSelectedClass(classItem)}
                                className={`cursor-pointer rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${selectedClass?.id === classItem.id
                                    ? "border-blue-600 bg-blue-50"
                                    : "border-slate-200 bg-white"
                                    }`}
                            >

                                <div className="flex items-center justify-between">

                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            {classItem.name}
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-500">
                                            মোট শিক্ষার্থী
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                                        📚
                                    </div>

                                </div>

                                <div className="mt-5 flex items-end justify-between">

                                    <p className="text-3xl font-bold text-blue-700">
                                        {classItem.students}
                                    </p>

                                    <span className="text-sm font-medium text-slate-500">
                                        জন শিক্ষার্থী
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>
                    {totalClassPages > 1 && (
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                            <button
                                onClick={() => {
                                    setCurrentClassPage((prev) => prev - 1);
                                    setSelectedClass(null);
                                }}
                                disabled={currentClassPage === 1}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                পূর্ববর্তী
                            </button>

                            {Array.from({ length: totalClassPages }, (_, index) => (
                                <button
                                    key={index + 1}
                                    onClick={() => {
                                        setCurrentClassPage(index + 1);
                                        setSelectedClass(null);
                                    }}
                                    className={`h-10 w-10 rounded-lg text-sm font-semibold transition ${currentClassPage === index + 1
                                        ? "bg-blue-700 text-white"
                                        : "border border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
                                        }`}
                                >
                                    {index + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => {
                                    setCurrentClassPage((prev) => prev + 1);
                                    setSelectedClass(null);
                                }}
                                disabled={currentClassPage === totalClassPages}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                পরবর্তী
                            </button>
                        </div>
                    )}
                </section>

                {/* Selected Class Details */}
                {selectedClass && (
                    <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6">

                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <div>
                                <p className="text-sm font-medium text-blue-700">
                                    নির্বাচিত শ্রেণি
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                    {selectedClass.name}
                                </h3>
                            </div>

                            <button
                                onClick={() => setSelectedClass(null)}
                                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                            >
                                বন্ধ করুন
                            </button>

                        </div>


                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

                            <div className="rounded-xl bg-white p-5">
                                <p className="text-sm text-slate-500">মোট শিক্ষার্থী</p>
                                <p className="mt-2 text-2xl font-bold text-blue-700">
                                    {selectedClass.students} জন
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-5">
                                <p className="text-sm text-slate-500">ছাত্র</p>
                                <p className="mt-2 text-2xl font-bold text-indigo-700">
                                    {selectedClass.boys} জন
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-5">
                                <p className="text-sm text-slate-500">ছাত্রী</p>
                                <p className="mt-2 text-2xl font-bold text-pink-600">
                                    {selectedClass.girls} জন
                                </p>
                            </div>

                        </div>
                        <div className="mt-6">
                            <div className="mb-2 flex justify-between text-sm font-medium">
                                <span className="text-blue-700">
                                    ছাত্র {selectedClass.boys} জন (
                                    {selectedClass.students > 0
                                        ? ((selectedClass.boys / selectedClass.students) * 100).toFixed(1)
                                        : 0}%)
                                </span>

                                <span className="text-pink-600">
                                    ছাত্রী {selectedClass.girls} জন (
                                    {selectedClass.students > 0
                                        ? ((selectedClass.girls / selectedClass.students) * 100).toFixed(1)
                                        : 0}%)
                                </span>
                            </div>

                            <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className="bg-blue-600 transition-all"
                                    style={{
                                        width: `${(selectedClass.boys / selectedClass.students) * 100
                                            }%`,
                                    }}
                                />

                                <div
                                    className="bg-pink-500 transition-all"
                                    style={{
                                        width: `${(selectedClass.girls / selectedClass.students) * 100
                                            }%`,
                                    }}
                                />
                            </div>
                        </div>

                    </div>
                )}




            </div>

        </main>
    );

}
