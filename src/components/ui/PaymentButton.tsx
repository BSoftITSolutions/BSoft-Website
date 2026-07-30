import { useState, useEffect, useRef, type ChangeEvent, type FormEvent, type WheelEvent } from "react";
import {
  IndianRupee,
  X,
  Copy,
  Check,
  Upload,
  Loader2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";

// ⬇️ Deployed Apps Script Web App URL (ends with /exec).
// NOTE: the Apps Script code changed for this multi-step flow — update the script
// and RE-DEPLOY. If the /exec URL changes after redeploy, paste the new one here.
const PAYMENT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwhSc5_svZyy3134a_2bl9LYIRXCAlNp7omJzCsp0ZH4-n7FpJ408GT8exdAQ0ioGM2UQ/exec";

// UPI details
const UPI_ID = "byella.dilipkumar@federal";
const UPI_NAME = "BYELLA DILIP KUMAR";
const QR_IMAGE = "/payment-qr.png"; // place the QR image in public/ with this name

const DEGREE_OPTIONS = ["B.Tech", "M.Tech", "Ph.D", "M.Sc", "B.Sc", "BCA", "MCA", "Diploma", "Other"];
const STREAM_OPTIONS = ["CSE", "ECE", "EEE", "AIML", "AIDS", "IT", "Mechanical", "Civil", "Other"];
const MAX_FILE_MB = 5;

type Step = "details" | "pay" | "confirm" | "done";

type Details = {
  name: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  stream: string;
  projectTitle: string;
  proposedAmount: string;
  purpose: string;
  upiName: string;
};

const emptyDetails: Details = {
  name: "",
  email: "",
  phone: "",
  college: "",
  degree: "",
  stream: "",
  projectTitle: "",
  proposedAmount: "",
  purpose: "",
  upiName: "",
};

const generateRefId = () =>
  "BSOFT-" +
  Date.now().toString(36).toUpperCase() +
  "-" +
  Math.random().toString(36).slice(2, 6).toUpperCase();

const PaymentButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [step, setStep] = useState<Step>("details");
  const [refId, setRefId] = useState("");
  const [details, setDetails] = useState<Details>(emptyDetails);

  const [degree, setDegree] = useState("");
  const [stream, setStream] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const confirmFormRef = useRef<HTMLFormElement>(null);

  // Appear shortly after load, matching the WhatsApp button
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Prevent number inputs from changing value when the modal is scrolled over them.
  const blurOnWheel = (e: WheelEvent<HTMLInputElement>) => e.currentTarget.blur();

  // On mobile, when the user returns from their UPI app, advance to the confirm step.
  useEffect(() => {
    if (step !== "pay") return;
    const onVisible = () => {
      if (document.visibilityState === "visible") setStep("confirm");
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [step]);

  const resetAll = () => {
    setStep("details");
    setRefId("");
    setDetails(emptyDetails);
    setDegree("");
    setStream("");
    setFile(null);
    setStatus(null);
    setIsSubmitting(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // small delay so the closing animation isn't janky, then reset
    setTimeout(resetAll, 150);
  };

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const toBase64 = (f: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(f);
      reader.onload = () => resolve(String(reader.result).split(",")[1]);
      reader.onerror = reject;
    });

  const upiLink = (scheme: string) => {
    const params =
      `pa=${UPI_ID}` +
      `&pn=${encodeURIComponent(UPI_NAME)}` +
      `&am=${encodeURIComponent(details.proposedAmount || "")}` +
      `&cu=INR` +
      `&tn=${encodeURIComponent(refId)}`;
    return scheme + params;
  };

  // ---- Step 1: details -> write "Pending" row ----
  const handleDetailsSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const fd = new FormData(e.currentTarget);
    const d: Details = {
      name: (fd.get("name") as string) || "",
      email: (fd.get("email") as string) || "",
      phone: (fd.get("phone") as string) || "",
      college: (fd.get("college") as string) || "",
      degree: degree === "Other" ? (fd.get("degreeOther") as string) || "Other" : degree,
      stream: stream === "Other" ? (fd.get("streamOther") as string) || "Other" : stream,
      projectTitle: (fd.get("projectTitle") as string) || "",
      proposedAmount: (fd.get("proposedAmount") as string) || "",
      purpose: (fd.get("purpose") as string) || "",
      upiName: (fd.get("upiName") as string) || "",
    };
    const id = generateRefId();
    setDetails(d);
    setRefId(id);

    try {
      await fetch(PAYMENT_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", refId: id, ...d }),
      });
    } catch (err) {
      // Fire-and-forget; the lead capture is best-effort. Still let the user pay.
      console.error("Pending save failed:", err);
    } finally {
      setIsSubmitting(false);
      setStep("pay");
    }
  };

  // ---- Step 3: confirm -> update row with screenshot / amount / UTR ----
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f) {
      if (!f.type.startsWith("image/")) {
        setStatus({ success: false, message: "Please upload an image file (screenshot)." });
        e.target.value = "";
        return;
      }
      if (f.size > MAX_FILE_MB * 1024 * 1024) {
        setStatus({ success: false, message: `Image must be under ${MAX_FILE_MB} MB.` });
        e.target.value = "";
        return;
      }
      setStatus(null);
    }
    setFile(f);
  };

  const handleConfirmSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setStatus({ success: false, message: "Please attach your payment screenshot." });
      return;
    }
    setIsSubmitting(true);
    setStatus(null);

    try {
      const fd = new FormData(e.currentTarget);
      const fileData = await toBase64(file);
      await fetch(PAYMENT_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update",
          refId,
          amountPaid: (fd.get("amountPaid") as string) || "",
          utr: (fd.get("utr") as string) || "",
          fileName: file.name,
          mimeType: file.type,
          fileData,
        }),
      });
      setStep("done");
    } catch (err) {
      console.error("Confirm submit failed:", err);
      setStatus({
        success: false,
        message: "❌ Something went wrong. Please try again or contact us on WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) return null;

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const payAppClass =
    "flex flex-col items-center justify-center py-3 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-colors";

  const stepIndex = step === "details" ? 0 : step === "pay" ? 1 : 2;

  return (
    <>
      {/* Floating Payment Button — sits above the WhatsApp button */}
      <div className="fixed bottom-24 right-6 transition-all duration-500" style={{ zIndex: 9999 }}>
        <div className="relative group">
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-gray-800 text-white text-sm py-2 px-3 rounded-lg whitespace-nowrap shadow-lg">
              Pay Now
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-800"></div>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 relative"
            aria-label="Make a Payment"
          >
            <IndianRupee className="w-7 h-7 text-white" />
            <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-60"></div>
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0" style={{ zIndex: 10000 }}>
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={closeModal}></div>

          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl max-h-[92vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <IndianRupee className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Make a Payment</h3>
                      <p className="text-blue-100 text-sm">
                        {step === "details" && "Step 1 of 3 · Your details"}
                        {step === "pay" && "Step 2 of 3 · Pay"}
                        {step === "confirm" && "Step 3 of 3 · Confirm"}
                        {step === "done" && "Done"}
                      </p>
                    </div>
                  </div>
                  <button onClick={closeModal} className="text-white hover:text-blue-100" aria-label="Close">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Step dots */}
                {step !== "done" && (
                  <div className="flex gap-1.5 mt-3">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full ${i <= stepIndex ? "bg-white" : "bg-white/30"}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6">
                {/* ---------- STEP 1: DETAILS ---------- */}
                {step === "details" && (
                  <form onSubmit={handleDetailsSubmit} className="space-y-4">
                    <div>
                      <label className={labelClass}>Name<span className="text-red-500">*</span></label>
                      <input name="name" required className={inputClass} placeholder="Your full name" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Email<span className="text-red-500">*</span></label>
                        <input type="email" name="email" required className={inputClass} placeholder="you@example.com" />
                      </div>
                      <div>
                        <label className={labelClass}>Phone<span className="text-red-500">*</span></label>
                        <input type="tel" name="phone" required className={inputClass} placeholder="10-digit number" />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>College / Institution / University</label>
                      <input name="college" className={inputClass} placeholder="Your institution" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Degree</label>
                        <select name="degree" value={degree} onChange={(e) => setDegree(e.target.value)} className={inputClass}>
                          <option value="">Select</option>
                          {DEGREE_OPTIONS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                        {degree === "Other" && (
                          <input name="degreeOther" className={`${inputClass} mt-2`} placeholder="Enter your degree" />
                        )}
                      </div>
                      <div>
                        <label className={labelClass}>Stream</label>
                        <select name="stream" value={stream} onChange={(e) => setStream(e.target.value)} className={inputClass}>
                          <option value="">Select</option>
                          {STREAM_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        {stream === "Other" && (
                          <input name="streamOther" className={`${inputClass} mt-2`} placeholder="Enter your stream" />
                        )}
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Project Title</label>
                      <input name="projectTitle" className={inputClass} placeholder="Your project title" />
                    </div>

                    <div>
                      <label className={labelClass}>Proposed Amount (₹)<span className="text-red-500">*</span></label>
                      <input type="number" name="proposedAmount" min="1" required onWheel={blurOnWheel} className={inputClass} placeholder="e.g. 10000" />
                    </div>

                    <div>
                      <label className={labelClass}>UPI Name</label>
                      <input name="upiName" className={inputClass} placeholder="Name on the account you'll pay from" />
                    </div>

                    <div>
                      <label className={labelClass}>Purpose</label>
                      <textarea name="purpose" rows={2} className={inputClass} placeholder="What is this payment for?" />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>
                      ) : (
                        <>Continue to Pay <ArrowRight className="w-5 h-5" /></>
                      )}
                    </button>
                  </form>
                )}

                {/* ---------- STEP 2: PAY ---------- */}
                {step === "pay" && (
                  <div className="space-y-5">
                    <div className="text-center">
                      <p className="text-sm text-slate-500">Amount to pay</p>
                      <p className="text-3xl font-bold text-blue-700">₹{details.proposedAmount || "—"}</p>
                      <p className="text-xs text-slate-500 mt-1">Ref: {refId}</p>
                    </div>

                    {/* UPI app icons — tap to open the app with the amount pre-filled */}
                    <div>
                      <p className="text-sm font-medium text-slate-700 text-center mb-3">
                        Tap your UPI app to pay ₹{details.proposedAmount}
                      </p>
                      <div className="grid grid-cols-4 gap-2">
                        <a href={upiLink("tez://upi/pay?")} className={payAppClass} aria-label="Pay with Google Pay">
                          <SiGooglepay className="w-9 h-9" style={{ color: "#4285F4" }} />
                          <span className="text-[11px] mt-1 text-slate-600">GPay</span>
                        </a>
                        <a href={upiLink("phonepe://pay?")} className={payAppClass} aria-label="Pay with PhonePe">
                          <SiPhonepe className="w-7 h-7" style={{ color: "#5F259F" }} />
                          <span className="text-[11px] mt-1 text-slate-600">PhonePe</span>
                        </a>
                        <a href={upiLink("paytmmp://pay?")} className={payAppClass} aria-label="Pay with Paytm">
                          <SiPaytm className="w-8 h-8" style={{ color: "#00BAF2" }} />
                          <span className="text-[11px] mt-1 text-slate-600">Paytm</span>
                        </a>
                        <a href={upiLink("upi://pay?")} className={payAppClass} aria-label="Pay with any UPI app">
                          <IndianRupee className="w-6 h-6 text-blue-600" />
                          <span className="text-[11px] mt-1 text-slate-600">Any UPI</span>
                        </a>
                      </div>
                      <p className="text-[11px] text-slate-400 text-center mt-2">
                        Opens the app with the amount pre-filled. On a computer, scan the QR below.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-gray-200" />
                      <span className="text-xs text-slate-400">or scan the QR</span>
                      <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* QR */}
                    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-center">
                      <img
                        src={QR_IMAGE}
                        alt="UPI payment QR code"
                        className="w-44 h-44 object-contain mx-auto rounded-lg bg-white p-2 border border-gray-200"
                      />
                      <div className="mt-3 flex items-center justify-center gap-2">
                        <span className="text-sm font-semibold text-blue-700 break-all">{UPI_ID}</span>
                        <button onClick={copyUpiId} className="text-blue-600 hover:text-blue-800" aria-label="Copy UPI ID" type="button">
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{UPI_NAME}</p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep("details")}
                        className="flex items-center justify-center gap-1 px-4 py-3 rounded-xl border border-gray-300 text-sm font-medium text-slate-600 hover:bg-gray-50"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        onClick={() => setStep("confirm")}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2"
                      >
                        I've completed the payment <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ---------- STEP 3: CONFIRM ---------- */}
                {step === "confirm" && (
                  <form ref={confirmFormRef} onSubmit={handleConfirmSubmit} className="space-y-4">
                    <p className="text-sm text-slate-600">
                      Almost done — share your payment proof so we can verify it.
                    </p>

                    <div>
                      <label className={labelClass}>Amount Paid (₹)<span className="text-red-500">*</span></label>
                      <input
                        type="number"
                        name="amountPaid"
                        min="1"
                        required
                        onWheel={blurOnWheel}
                        defaultValue={details.proposedAmount}
                        className={inputClass}
                        placeholder="Amount you actually paid"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>UPI Transaction ID / UTR <span className="text-gray-400">(optional)</span></label>
                      <input name="utr" className={inputClass} placeholder="From your UPI app receipt" />
                    </div>

                    <div>
                      <label className={labelClass}>Payment Screenshot<span className="text-red-500">*</span></label>
                      <label className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl border border-dashed border-gray-400 cursor-pointer hover:bg-gray-50 text-sm text-gray-600">
                        <Upload className="w-4 h-4" />
                        <span className="truncate">{file ? file.name : "Upload screenshot (max 5 MB)"}</span>
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                      </label>
                    </div>

                    {status && (
                      <div className={`text-sm rounded-lg p-3 ${status.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                        {status.message}
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep("pay")}
                        className="flex items-center justify-center gap-1 px-4 py-3 rounded-xl border border-gray-300 text-sm font-medium text-slate-600 hover:bg-gray-50"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                        ) : (
                          "Submit Payment Proof"
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* ---------- DONE ---------- */}
                {step === "done" && (
                  <div className="text-center py-6 space-y-3">
                    <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
                    <h4 className="text-lg font-semibold text-slate-800">Payment proof received!</h4>
                    <p className="text-sm text-slate-600">
                      Thank you, {details.name || "there"}. We'll verify your payment and send a confirmation
                      email to <span className="font-medium">{details.email}</span> shortly.
                    </p>
                    <p className="text-xs text-slate-400">Reference: {refId}</p>
                    <button
                      onClick={closeModal}
                      className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentButton;
