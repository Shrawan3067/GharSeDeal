"use client";
import { useState, useCallback, useEffect } from "react";
import {
  Check,
  Upload,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Zap,
  X,
  Image,
  Brain,
  Sparkles,
  Phone,
  Loader2,
  Eye,
  Tag,
  FileText,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Wand2,
  Camera,
  GripVertical,
} from "lucide-react";
import { CATEGORIES, CITIES } from "../../lib/categories";
import { apiMethods, absMediaUrl, getCityGeo } from "../../lib/api";
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from "next/navigation";
import { PRICE_TYPES, BOOST_PLANS } from "../../lib/constants";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import { useToast } from "../../components/ui/Toast";
import { isValidIndianPhone } from "../../lib/utils/validation";

const STEPS = [
  { id: 1, label: "Photos", icon: Camera, description: "Upload images" },
  { id: 2, label: "AI Magic", icon: Wand2, description: "Smart analysis" },
  { id: 3, label: "Details", icon: FileText, description: "Listing info" },
  { id: 4, label: "Publish", icon: MapPin, description: "Location & contact" },
];

export default function PostPage() {
  const { success: toastSuccess, error: toastError } = useToast();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [boostOpen, setBoostOpen] = useState(false);
  const [selectedBoost, setSelectedBoost] = useState(null);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiApplied, setAiApplied] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [dragOver, setDragOver] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  const [autoFillAnimating, setAutoFillAnimating] = useState({});
  const [imageFiles, setImageFiles] = useState([]);

  const [form, setForm] = useState({
    category: "",
    subcategory: "",
    title: "",
    description: "",
    price: "",
    priceType: "fixed",
    images: [],
    city: "",
    area: "",
    phone: "",
    name: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login?next=/post");
    }
  }, [isAuthenticated, router]);

  const addImages = (files) => {
    const imgs = files.filter((f) => f.type.startsWith("image/")).slice(0, 8 - form.images.length);
    if (imgs.length === 0) return;
    setImageFiles((prev) => [...prev, ...imgs].slice(0, 8));
    update("images", [...form.images, ...imgs.map((f) => URL.createObjectURL(f))].slice(0, 8));
  };

  const removeImage = (index) => {
    setImageFiles((prev) => prev.filter((_, j) => j !== index));
    update("images", form.images.filter((_, j) => j !== index));
  };

  const selectedCat = CATEGORIES.find((c) => c.id === form.category);

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: "" }));
  };

  // Animated auto-fill function
  const animatedAutoFill = useCallback(
    async (suggestion) => {
      const fields = [
        { key: "category", value: suggestion.category },
        { key: "subcategory", value: suggestion.subcategory },
        { key: "title", value: suggestion.title },
        { key: "description", value: suggestion.description },
        { key: "price", value: suggestion.price },
        { key: "priceType", value: suggestion.priceType },
      ];

      for (const field of fields) {
        setAutoFillAnimating((prev) => ({ ...prev, [field.key]: true }));

        if (field.key === "title" || field.key === "description") {
          // Typewriter effect for text fields
          const text = field.value;
          for (let i = 0; i <= text.length; i++) {
            await new Promise((r) => setTimeout(r, 15));
            setForm((f) => ({ ...f, [field.key]: text.slice(0, i) }));
          }
        } else {
          await new Promise((r) => setTimeout(r, 200));
          setForm((f) => ({ ...f, [field.key]: field.value }));
        }

        await new Promise((r) => setTimeout(r, 150));
        setAutoFillAnimating((prev) => ({ ...prev, [field.key]: false }));
      }

      setAiApplied(true);
      toastSuccess("AI suggestions applied to your listing!", "Auto-filled ✨");
    },
    [toastSuccess],
  );

  // AI Analysis Function
  const analyzeImages = async () => {
    if (form.images.length === 0) return;

    setAiAnalyzing(true);
    setAiProgress(0);

    try {
      // Simulate progressive analysis
      const progressSteps = [10, 25, 40, 55, 70, 85, 95, 100];
      for (const p of progressSteps) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setAiProgress(p);
      }

      const mockAiResponse = {
        category: "services",
        subcategory: "electrician",
        title: "Professional Electrician Services – Home & Commercial Wiring",
        description:
          "Expert electrician offering comprehensive electrical services including home wiring, panel upgrades, lighting installation, switch/socket replacement, and emergency repairs. Over 8 years of experience with licensed certification. Available for both residential and commercial projects. 24/7 emergency service available.",
        price: "2500",
        priceType: "per service",
        confidence: 94,
        tags: ["electrician", "wiring", "home repair", "emergency"],
      };

      setAiSuggestion(mockAiResponse);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toastError("AI analysis failed. Please try again.");
    } finally {
      setAiAnalyzing(false);
    }
  };

  // Apply AI Suggestion with animation
  const applyAiSuggestion = () => {
    if (aiSuggestion) {
      animatedAutoFill(aiSuggestion);
    }
  };

  // Skip to manual
  const skipToManual = () => {
    setAiSuggestion(null);
    setStep(3);
  };

  const validateStep = () => {
    const errors = {};
    if (step === 3) {
      if (!form.title.trim()) errors.title = "Title is required";
      else if (form.title.trim().length < 5)
        errors.title = "Title must be at least 5 characters";
      if (!form.description.trim())
        errors.description = "Description is required";
      else if (form.description.trim().length < 10)
        errors.description = "Description must be at least 10 characters";
      if (!form.price) errors.price = "Price is required";
      else if (Number(form.price) <= 0)
        errors.price = "Price must be greater than 0";
    }
    if (step === 4) {
      if (!form.name.trim()) errors.name = "Name is required";
      if (!form.phone.trim()) errors.phone = "Phone number is required";
      else if (!isValidIndianPhone(form.phone))
        errors.phone = "Enter a valid Indian phone number (10 digits)";
      if (!form.city) errors.city = "City is required";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const canNext = () => {
    if (step === 1) return form.images.length > 0;
    if (step === 2) return true;
    if (step === 3) return form.title && form.price && form.description;
    if (step === 4) return form.city && form.name && form.phone;
    return false;
  };

  const handleNext = () => {
    if (step === 3 || step === 4) {
      if (!validateStep()) return;
    }
    if (step === 1 && form.images.length > 0 && !aiSuggestion && !aiApplied) {
      analyzeImages();
    }
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      router.push("/login?next=/post");
      return;
    }
    setSubmitting(true);
    try {
      // Upload images first
      const uploaded = [];
      for (const file of imageFiles.slice(0, 8)) {
        const res = await apiMethods.uploadImage(file);
        const url = res.data?.data?.url;
        if (url) uploaded.push(absMediaUrl(url));
      }
      if (uploaded.length === 0) {
        throw new Error("No images uploaded. Please add at least one photo.");
      }

      const geo = getCityGeo(form.city);
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        currency: "INR",
        negotiable: form.priceType === "negotiable",
        category: form.category,
        subcategory: form.subcategory || undefined,
        condition: "good",
        location: {
          address: form.area || form.city,
          city: form.city,
          state: geo?.state || "India",
          country: "India",
          coordinates: geo ? [geo.lng, geo.lat] : [0, 0],
        },
        images: uploaded,
        tags: [],
        attributes: [
          { name: "priceType", value: form.priceType },
          { name: "contactName", value: form.name },
          { name: "contactPhone", value: `+91${form.phone}` },
        ],
      };

      await apiMethods.createListing(payload);
      setSubmitting(false);
      setSubmitted(true);
      toastSuccess(
        "Your listing has been posted successfully!",
        "Listing Published 🎉",
      );
    } catch (err) {
      setSubmitting(false);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to publish listing. Please try again.";
      toastError(msg);
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    addImages(Array.from(e.dataTransfer.files));
  };

  // Completion percentage
  const getCompletionPercent = () => {
    let filled = 0;
    const total = 7;
    if (form.images.length > 0) filled++;
    if (form.title) filled++;
    if (form.description) filled++;
    if (form.price) filled++;
    if (form.city) filled++;
    if (form.name) filled++;
    if (form.phone) filled++;
    return Math.round((filled / total) * 100);
  };

  // Success screen
  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-3xl p-8 shadow-card-hover border border-border/50">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 bg-success/20 rounded-full animate-ping" />
            <div className="relative w-24 h-24 bg-gradient-to-br from-success to-emerald-400 rounded-full flex items-center justify-center">
              <Check size={40} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <h1 className="text-2xl font-black text-primary mb-2">
            You&apos;re Live! 🎉
          </h1>
          <p className="text-muted text-sm mb-6 leading-relaxed">
            Your listing &ldquo;<strong>{form.title}</strong>&rdquo; is now
            visible to thousands of buyers across India.
          </p>

          {/* Stats preview */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Potential Views", value: "2.4K+", icon: Eye },
              {
                label: "Category",
                value: form.category || "General",
                icon: Tag,
              },
              { label: "Location", value: form.city || "India", icon: MapPin },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 rounded-xl p-3 text-center"
              >
                <stat.icon size={16} className="mx-auto text-accent mb-1.5" />
                <div className="text-xs font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-[10px] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Boost CTA */}
          <div className="relative overflow-hidden bg-gradient-to-r from-boost to-orange-400 rounded-2xl p-5 text-white mb-5">
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full" />
            <div className="absolute -right-2 -bottom-6 w-16 h-16 bg-white/5 rounded-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={20} className="text-yellow-200" />
                <h3 className="font-black text-base">
                  Get 10x More Visibility
                </h3>
              </div>
              <p className="text-xs text-orange-100 mb-4 leading-relaxed">
                Boosted listings appear at the top and get seen by 10x more
                buyers. Starting at just ₹ 299.
              </p>
              <button
                onClick={() => setBoostOpen(true)}
                className="w-full bg-white text-boost font-black py-3 rounded-xl text-sm hover:bg-orange-50 transition-all active:scale-[0.98]"
              >
                🚀 Boost My Listing Now
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href="/dashboard"
              className="flex-1 py-3 border-2 border-primary text-primary font-bold rounded-xl text-sm hover:bg-primary hover:text-white transition-all text-center"
            >
              View Dashboard
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setAiSuggestion(null);
                setAiApplied(false);
                setImageFiles([]);
                setForm({
                  category: "",
                  subcategory: "",
                  title: "",
                  description: "",
                  price: "",
                  priceType: "fixed",
                  images: [],
                  city: "",
                  area: "",
                  phone: "",
                  name: "",
                });
              }}
              className="flex-1 py-3 bg-primary text-white font-bold rounded-xl text-sm hover:bg-opacity-90 transition-all"
            >
              Post Another
            </button>
          </div>
        </div>

        <Modal
          isOpen={boostOpen}
          onClose={() => setBoostOpen(false)}
          title="🚀 Choose a Boost Plan"
        >
          <div className="space-y-3 mb-4">
            {BOOST_PLANS.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedBoost(plan.id)}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  selectedBoost === plan.id
                    ? "border-accent bg-primary-light shadow-md"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">
                        {plan.name}
                      </span>
                      {plan.popular && (
                        <span className="text-[10px] bg-accent text-primary font-bold px-2 py-0.5 rounded-full">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted">
                      {plan.duration} · {plan.highlights}+ extra views
                    </p>
                  </div>
                  <span className="text-xl font-black text-primary">
                    ₹ {plan.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="boost"
            fullWidth
            size="lg"
            disabled={!selectedBoost}
            onClick={() => {
              alert("Boost activated! (mock)");
              setBoostOpen(false);
            }}
          >
            Activate Boost 🔥
          </Button>
        </Modal>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24 sm:pb-8">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-black text-primary mb-1">
          Create Your Listing
        </h1>
        <p className="text-sm text-muted">
          Upload photos and let AI do the heavy lifting ✨
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-muted">Progress</span>
          <span className="text-xs font-bold text-primary">
            {getCompletionPercent()}% complete
          </span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-700 ease-out"
            style={{ width: `${getCompletionPercent()}%` }}
          />
        </div>
      </div>

      {/* Step indicator - redesigned */}
      <div className="flex items-center mb-8 bg-white rounded-2xl p-3 shadow-card border border-border/50">
        {STEPS.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = step === s.id;
          const isCompleted = step > s.id;

          return (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => {
                  if (isCompleted) setStep(s.id);
                }}
                disabled={!isCompleted}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all w-full ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : isCompleted
                      ? "bg-success/10 text-success cursor-pointer hover:bg-success/20"
                      : "text-muted"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isActive
                      ? "bg-white/20"
                      : isCompleted
                        ? "bg-success/20"
                        : "bg-gray-100"
                  }`}
                >
                  {isCompleted ? <Check size={14} /> : <StepIcon size={14} />}
                </div>
                <div className="hidden sm:block text-left min-w-0">
                  <div className="text-xs font-bold truncate">{s.label}</div>
                  <div
                    className={`text-[10px] truncate ${isActive ? "text-white/70" : "text-muted"}`}
                  >
                    {s.description}
                  </div>
                </div>
              </button>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-6 h-0.5 mx-1 flex-shrink-0 rounded-full transition-colors ${
                    isCompleted ? "bg-success" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Step card */}
      <div className="bg-white rounded-3xl shadow-card-hover border border-border/50 overflow-hidden">
        {/* Step header accent bar */}
        <div
          className={`h-1 transition-all duration-500 ${
            step === 1
              ? "bg-gradient-to-r from-blue-400 to-purple-500"
              : step === 2
                ? "bg-gradient-to-r from-purple-500 to-pink-500"
                : step === 3
                  ? "bg-gradient-to-r from-accent to-primary"
                  : "bg-gradient-to-r from-success to-emerald-400"
          }`}
        />

        <div className="p-6">
          {/* Step 1: Photos */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Camera size={18} className="text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-primary">
                    Upload Photos
                  </h2>
                  <p className="text-xs text-muted">
                    Great photos = 3x more inquiries
                  </p>
                </div>
              </div>

              {/* Upload area */}
              <label
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`block border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all mb-4 ${
                  dragOver
                    ? "border-accent bg-accent/5 scale-[1.02]"
                    : "border-gray-200 hover:border-accent hover:bg-gray-50"
                }`}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    addImages(Array.from(e.target.files || []));
                    e.target.value = "";
                  }}
                />
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload
                    size={28}
                    className={`text-blue-500 transition-transform ${dragOver ? "scale-110 -translate-y-1" : ""}`}
                  />
                </div>
                <p className="font-bold text-primary text-sm mb-1">
                  {dragOver
                    ? "Drop your photos here!"
                    : "Drag & drop or click to upload"}
                </p>
                <p className="text-xs text-muted">
                  JPG, PNG up to 10MB · Max 8 photos
                </p>
                <div className="flex items-center justify-center gap-4 mt-4">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted">
                    <CheckCircle2 size={12} className="text-success" />
                    <span>Auto-compressed</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-muted">
                    <CheckCircle2 size={12} className="text-success" />
                    <span>AI analyzed</span>
                  </div>
                </div>
              </label>

              {/* Image previews */}
              {form.images.length > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-muted">
                      {form.images.length}/8 photos uploaded
                    </span>
                    <span className="text-[10px] text-muted">
                      Drag to reorder
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {form.images.map((url, i) => (
                      <div
                        key={i}
                        className="group relative aspect-square rounded-xl overflow-hidden border-2 border-border hover:border-accent transition-all cursor-grab active:cursor-grabbing"
                      >
                        <img
                          src={url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(i);
                          }}
                          className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-danger transition-all"
                        >
                          <X size={11} className="text-white" />
                        </button>
                        <div className="absolute top-1.5 left-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical
                            size={14}
                            className="text-white drop-shadow"
                          />
                        </div>
                        {i === 0 && (
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent text-white text-[9px] font-bold text-center py-1.5 pt-3">
                            COVER PHOTO
                          </div>
                        )}
                      </div>
                    ))}
                    {form.images.length < 8 && (
                      <label className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-gray-50 transition-all">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            addImages(Array.from(e.target.files || []));
                            e.target.value = "";
                          }}
                        />
                        <Upload size={16} className="text-gray-400 mb-1" />
                        <span className="text-[10px] text-muted">Add more</span>
                      </label>
                    )}
                  </div>
                </>
              ) : (
                <div className="mt-4 flex items-center gap-3 text-xs text-amber-700 bg-amber-50 px-4 py-3 rounded-xl border border-amber-200">
                  <AlertCircle
                    size={16}
                    className="text-amber-500 flex-shrink-0"
                  />
                  <span>
                    Upload at least one photo to continue. Our AI will analyze
                    it to auto-fill your listing details.
                  </span>
                </div>
              )}

              {/* Photo tips */}
              {form.images.length > 0 && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mt-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={14} className="text-purple-500" />
                    <span className="text-xs font-bold text-primary">
                      Pro Tips for Better Photos
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Good lighting, no filters",
                      "Show the actual item/service",
                      "Include multiple angles",
                      "Clear, high resolution",
                    ].map((tip) => (
                      <div
                        key={tip}
                        className="flex items-center gap-1.5 text-[11px] text-muted"
                      >
                        <Check
                          size={10}
                          className="text-success flex-shrink-0"
                        />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: AI Analysis */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Wand2 size={18} className="text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-primary">
                    AI Smart Analysis
                  </h2>
                  <p className="text-xs text-muted">
                    Let AI create your perfect listing
                  </p>
                </div>
              </div>

              {/* Analyzing state */}
              {aiAnalyzing && (
                <div className="text-center py-10">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-purple-100 rounded-full" />
                    <svg className="absolute inset-0 w-24 h-24 -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="44"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${aiProgress * 2.76} 276`}
                        className="transition-all duration-300"
                      />
                      <defs>
                        <linearGradient id="gradient">
                          <stop offset="0%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#EC4899" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Brain
                        size={28}
                        className="text-purple-500 animate-pulse"
                      />
                    </div>
                  </div>
                  <h3 className="font-bold text-primary mb-2">
                    Analyzing your photos...
                  </h3>
                  <p className="text-xs text-muted mb-4">
                    {aiProgress < 30
                      ? "Detecting objects and categories..."
                      : aiProgress < 60
                        ? "Generating title and description..."
                        : aiProgress < 90
                          ? "Estimating optimal price..."
                          : "Finalizing suggestions..."}
                  </p>
                  <div className="max-w-xs mx-auto h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
                      style={{ width: `${aiProgress}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-muted mt-2 inline-block">
                    {aiProgress}%
                  </span>
                </div>
              )}

              {/* AI Suggestion Result */}
              {aiSuggestion && !aiAnalyzing && (
                <div className="space-y-4">
                  {/* Confidence badge */}
                  <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl py-3 px-4 border border-green-200">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Sparkles size={14} className="text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-green-800">
                        {aiSuggestion.confidence}% Confidence Match
                      </div>
                      <div className="text-[10px] text-green-600">
                        AI analyzed {form.images.length} photo
                        {form.images.length > 1 ? "s" : ""} successfully
                      </div>
                    </div>
                  </div>

                  {/* Preview card */}
                  <div className="border-2 border-purple-200 rounded-2xl overflow-hidden bg-gradient-to-b from-purple-50/50 to-white">
                    <div className="bg-purple-100/50 px-4 py-2.5 flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
                        <Wand2 size={12} />
                        AI Generated Preview
                      </span>
                      <span className="text-[10px] bg-purple-200 text-purple-700 px-2 py-0.5 rounded-full font-semibold">
                        Auto-fill ready
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      {/* Category */}
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Tag size={13} className="text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-muted uppercase tracking-wide font-semibold">
                            Category
                          </div>
                          <div className="text-sm font-semibold text-primary truncate">
                            {aiSuggestion.category}{" "}
                            <span className="text-muted font-normal">
                              › {aiSuggestion.subcategory}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Title */}
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FileText size={13} className="text-amber-600" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-muted uppercase tracking-wide font-semibold">
                            Title
                          </div>
                          <div className="text-sm font-semibold text-primary">
                            {aiSuggestion.title}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FileText size={13} className="text-green-600" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-muted uppercase tracking-wide font-semibold">
                            Description
                          </div>
                          <div className="text-xs text-muted leading-relaxed line-clamp-3">
                            {aiSuggestion.description}
                          </div>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <DollarSign size={13} className="text-emerald-600" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-muted uppercase tracking-wide font-semibold">
                            Suggested Price
                          </div>
                          <div className="text-sm font-bold text-success">
                            ₹ {Number(aiSuggestion.price).toLocaleString()}{" "}
                            <span className="text-xs font-normal text-muted">
                              / {aiSuggestion.priceType}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tags */}
                      {aiSuggestion.tags && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {aiSuggestion.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-gray-100 text-muted px-2 py-0.5 rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={applyAiSuggestion}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm hover:from-purple-600 hover:to-blue-600 transition-all active:scale-[0.98] shadow-lg shadow-purple-200"
                    >
                      <Sparkles size={16} />
                      Apply & Auto-fill
                    </button>
                    <button
                      onClick={skipToManual}
                      className="flex items-center justify-center gap-2 bg-gray-100 text-gray-600 py-3.5 px-5 rounded-xl font-medium text-sm hover:bg-gray-200 transition-all"
                    >
                      Edit Manually
                    </button>
                  </div>
                </div>
              )}

              {/* No AI suggestion & not analyzing */}
              {!aiSuggestion && !aiAnalyzing && (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3">
                    <Brain size={32} className="text-purple-400" />
                  </div>
                  {form.images.length > 0 ? (
                    <>
                      <h3 className="font-bold text-primary mb-2">
                        Ready to Analyze
                      </h3>
                      <p className="text-sm text-muted mb-5 max-w-xs mx-auto">
                        Click below to let AI analyze your {form.images.length}{" "}
                        photo
                        {form.images.length > 1 ? "s" : ""} and auto-generate
                        your listing.
                      </p>
                      <button
                        onClick={analyzeImages}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 px-8 rounded-xl font-bold hover:from-purple-600 hover:to-blue-600 transition-all active:scale-[0.98] shadow-lg shadow-purple-200"
                      >
                        <Brain size={16} />
                        Analyze with AI
                      </button>
                      <button
                        onClick={skipToManual}
                        className="block mx-auto mt-3 text-xs text-muted hover:text-primary transition-colors"
                      >
                        or fill in manually →
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className="font-bold text-primary mb-2">
                        No Photos Yet
                      </h3>
                      <p className="text-sm text-muted mb-5">
                        Go back and upload photos to enable AI analysis
                      </p>
                      <button
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-opacity-90 transition-colors"
                      >
                        <ChevronLeft size={16} />
                        Upload Photos
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* AI Applied Success */}
              {aiApplied && !aiSuggestion && !aiAnalyzing && form.title && (
                <div className="mt-4 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <div>
                    <div className="text-xs font-bold text-green-800">
                      AI suggestions applied!
                    </div>
                    <div className="text-[11px] text-green-600">
                      Your listing details have been auto-filled. Continue to
                      review and edit.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <FileText size={18} className="text-accent" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-primary">
                      Listing Details
                    </h2>
                    <p className="text-xs text-muted">
                      {aiApplied
                        ? "AI-filled — review and edit as needed"
                        : "Tell buyers about your listing"}
                    </p>
                  </div>
                </div>
                {aiApplied && (
                  <span className="text-[10px] bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                    <Sparkles size={10} />
                    AI Filled
                  </span>
                )}
              </div>

              <div className="space-y-5">
                {/* Category & Subcategory */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      Category
                    </label>
                    <div
                      className={`relative transition-all duration-300 ${autoFillAnimating.category ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                    >
                      <select
                        value={form.category}
                        onChange={(e) => {
                          update("category", e.target.value);
                          update("subcategory", "");
                        }}
                        className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background cursor-pointer"
                      >
                        <option value="">Select category</option>
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.icon} {c.name}
                          </option>
                        ))}
                      </select>
                      {autoFillAnimating.category && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <Sparkles
                            size={14}
                            className="text-purple-500 animate-pulse"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      Subcategory
                    </label>
                    <div
                      className={`relative transition-all duration-300 ${autoFillAnimating.subcategory ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                    >
                      <select
                        value={form.subcategory}
                        onChange={(e) => update("subcategory", e.target.value)}
                        disabled={!selectedCat}
                        className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background cursor-pointer disabled:opacity-50"
                      >
                        <option value="">Select</option>
                        {selectedCat?.subcategories?.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                    Title *
                  </label>
                  <div
                    className={`relative transition-all duration-300 ${autoFillAnimating.title ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                  >
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                      placeholder="e.g. Professional Electrician – Home Wiring"
                      maxLength={80}
                      aria-invalid={!!fieldErrors.title}
                      className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background ${fieldErrors.title ? "border-red-400 bg-red-50" : "border-border"}`}
                    />
                    {autoFillAnimating.title && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Sparkles
                          size={14}
                          className="text-purple-500 animate-pulse"
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between mt-1.5">
                    {fieldErrors.title ? (
                      <p
                        className="text-xs text-red-500 flex items-center gap-1"
                        role="alert"
                      >
                        <AlertCircle size={11} />
                        {fieldErrors.title}
                      </p>
                    ) : (
                      <span />
                    )}
                    <p
                      className={`text-xs ${form.title.length > 70 ? "text-amber-500 font-semibold" : "text-muted"}`}
                    >
                      {form.title.length}/80
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                    Description *
                  </label>
                  <div
                    className={`relative transition-all duration-300 ${autoFillAnimating.description ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                  >
                    <textarea
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      placeholder="Describe your service or item in detail..."
                      rows={5}
                      aria-invalid={!!fieldErrors.description}
                      className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background resize-none leading-relaxed ${fieldErrors.description ? "border-red-400 bg-red-50" : "border-border"}`}
                    />
                    {autoFillAnimating.description && (
                      <div className="absolute right-3 top-3">
                        <Sparkles
                          size={14}
                          className="text-purple-500 animate-pulse"
                        />
                      </div>
                    )}
                  </div>
                  {fieldErrors.description && (
                    <p
                      className="text-xs text-red-500 mt-1 flex items-center gap-1"
                      role="alert"
                    >
                      <AlertCircle size={11} />
                      {fieldErrors.description}
                    </p>
                  )}
                </div>

                {/* Price */}
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      Price (₹) *
                    </label>
                    <div
                      className={`relative transition-all duration-300 ${autoFillAnimating.price ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                    >
                      <DollarSign
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                      />
                      <input
                        type="number"
                        value={form.price}
                        onChange={(e) => update("price", e.target.value)}
                        placeholder="Enter price"
                        aria-invalid={!!fieldErrors.price}
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background ${fieldErrors.price ? "border-red-400 bg-red-50" : "border-border"}`}
                      />
                    </div>
                    {fieldErrors.price && (
                      <p
                        className="text-xs text-red-500 mt-1 flex items-center gap-1"
                        role="alert"
                      >
                        <AlertCircle size={11} />
                        {fieldErrors.price}
                      </p>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      Price Type
                    </label>
                    <div
                      className={`relative transition-all duration-300 ${autoFillAnimating.priceType ? "ring-2 ring-purple-400 ring-offset-2 rounded-xl" : ""}`}
                    >
                      <select
                        value={form.priceType}
                        onChange={(e) => update("priceType", e.target.value)}
                        className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background cursor-pointer"
                      >
                        {PRICE_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t.charAt(0).toUpperCase() + t.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Location & Contact */}
          {step === 4 && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                  <MapPin size={18} className="text-success" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-primary">
                    Almost Done!
                  </h2>
                  <p className="text-xs text-muted">
                    Add contact info so buyers can reach you
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={!!fieldErrors.name}
                    className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background ${fieldErrors.name ? "border-red-400 bg-red-50" : "border-border"}`}
                  />
                  {fieldErrors.name && (
                    <p
                      className="text-xs text-red-500 mt-1 flex items-center gap-1"
                      role="alert"
                    >
                      <AlertCircle size={11} />
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                    Phone Number *
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2 px-3 border-2 border-border rounded-xl bg-gray-50">
                      <span className="text-sm">🇮🇳</span>
                      <span className="text-sm font-semibold text-primary">
                        +91
                      </span>
                    </div>
                    <div className="relative flex-1">
                      <Phone
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                      />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="9876543210"
                        aria-invalid={!!fieldErrors.phone}
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background ${fieldErrors.phone ? "border-red-400 bg-red-50" : "border-border"}`}
                      />
                      {form.phone && isValidIndianPhone(form.phone) && (
                        <CheckCircle2
                          size={16}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-success"
                        />
                      )}
                    </div>
                  </div>
                  {fieldErrors.phone && (
                    <p
                      className="text-xs text-red-500 mt-1 flex items-center gap-1"
                      role="alert"
                    >
                      <AlertCircle size={11} />
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                {/* City & Area */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      City *
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => update("city", e.target.value)}
                      aria-invalid={!!fieldErrors.city}
                      className={`w-full px-4 py-3 border-2 rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background cursor-pointer ${fieldErrors.city ? "border-red-400 bg-red-50" : "border-border"}`}
                    >
                      <option value="">Select city</option>
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.city && (
                      <p
                        className="text-xs text-red-500 mt-1 flex items-center gap-1"
                        role="alert"
                      >
                        <AlertCircle size={11} />
                        {fieldErrors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted uppercase tracking-wide block mb-1.5">
                      Area / Locality
                    </label>
                    <input
                      type="text"
                      value={form.area}
                      onChange={(e) => update("area", e.target.value)}
                      placeholder="e.g. Baneshwor"
                      className="w-full px-4 py-3 border-2 border-border rounded-xl text-sm focus:border-accent transition-colors outline-none bg-background"
                    />
                  </div>
                </div>

                {/* Location hint */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-3.5">
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      size={15}
                      className="text-green-500 flex-shrink-0"
                    />
                    <span className="text-xs text-green-700 leading-relaxed">
                      Adding your location helps nearby buyers discover your
                      listing first in search results.
                    </span>
                  </div>
                </div>

                {/* Listing preview mini card */}
                <div className="border-2 border-border rounded-2xl p-4 bg-gray-50/50">
                  <div className="flex items-center gap-2 mb-3">
                    <Eye size={14} className="text-muted" />
                    <span className="text-xs font-bold text-muted uppercase tracking-wide">
                      Listing Preview
                    </span>
                  </div>
                  <div className="flex gap-3">
                    {form.images.length > 0 && (
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                        <img
                          src={form.images[0]}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-primary truncate">
                        {form.title || "Your listing title"}
                      </h4>
                      <p className="text-xs text-muted line-clamp-2 mt-0.5">
                        {form.description || "Your listing description..."}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        {form.price && (
                          <span className="text-xs font-bold text-success">
                            ₹ {Number(form.price).toLocaleString()}
                          </span>
                        )}
                        {form.city && (
                          <span className="text-[10px] text-muted flex items-center gap-0.5">
                            <MapPin size={9} />
                            {form.city}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation - redesigned */}
      <div className="flex items-center justify-between mt-6">
        <Button
          variant="ghost"
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          icon={<ChevronLeft size={16} />}
        >
          Back
        </Button>

        <div className="flex items-center gap-1.5">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={`w-2 h-2 rounded-full transition-all ${
                step === s.id
                  ? "w-6 bg-primary"
                  : step > s.id
                    ? "bg-success"
                    : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        <Button
          variant={step === 4 ? "boost" : "primary"}
          onClick={handleNext}
          disabled={!canNext() || (step === 2 && aiAnalyzing)}
          loading={submitting}
          icon={step === 4 ? <Check size={16} /> : <ChevronRight size={16} />}
        >
          {step === 4
            ? "Publish Listing"
            : step === 2
              ? aiSuggestion
                ? "Continue"
                : "Skip AI"
              : "Continue"}
        </Button>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-3 sm:hidden z-40">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <button
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="flex items-center gap-1 text-sm font-medium text-muted disabled:opacity-30"
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <div className="flex items-center gap-1.5">
            {STEPS.map((s) => (
              <div
                key={s.id}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  step === s.id
                    ? "w-4 bg-primary"
                    : step > s.id
                      ? "bg-success"
                      : "bg-gray-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            disabled={!canNext() || (step === 2 && aiAnalyzing)}
            className={`flex items-center gap-1.5 text-sm font-bold py-2.5 px-5 rounded-xl transition-all disabled:opacity-40 ${
              step === 4
                ? "bg-gradient-to-r from-boost to-orange-400 text-white"
                : "bg-primary text-white"
            }`}
          >
            {submitting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : step === 4 ? (
              <>
                Publish <Check size={14} />
              </>
            ) : (
              <>
                {step === 2 ? (aiSuggestion ? "Continue" : "Skip") : "Next"}{" "}
                <ChevronRight size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
