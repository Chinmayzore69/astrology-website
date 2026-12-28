import { o as __toESM } from "../_runtime.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as stringType, i as objectType, n as booleanType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { f as Slot, g as require_react, h as require_jsx_runtime, n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { a as fetchUserReports, c as isSupabaseConfigured, d as validateName, f as validatePassword, i as fetchUserChatMessages, l as useAuth, n as deleteUserChatMessages, o as insertUserChatMessage, r as deleteUserReport, s as insertUserReport, u as validateEmail } from "./AuthContext-DeKwD5T0.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-Hi7P71qB.mjs";
import { A as ArrowUpRight, C as EyeOff, D as Clock, E as Compass, O as Check, S as Eye, T as Copy, _ as LogOut, a as Sparkles, b as FingerprintPattern, c as RotateCw, d as Play, f as Pause, g as MapPin, h as Menu, i as Star, j as ArrowRight, k as Calendar, l as RotateCcw, m as MessageCircle, n as User, o as ShieldCheck, p as Orbit, r as Trash2, s as Send, t as X, u as RefreshCw, v as LockKeyhole, w as Earth, x as FileText, y as Heart } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BLHjnPAH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			cosmic: "cosmic-button",
			celestial: "celestial-button",
			nav: "nav-button",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			hero: "min-h-12 h-auto px-6 py-3",
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-overlay backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("cosmic-dialog fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function KundliEntry({ entry, onChange }) {
	const returnFocus = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: entry !== null,
		onOpenChange: (open) => {
			if (!open) onChange(null);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			onOpenAutoFocus: () => {
				const active = document.activeElement;
				returnFocus.current = active instanceof HTMLElement ? active : null;
			},
			onCloseAutoFocus: (event) => {
				event.preventDefault();
				returnFocus.current?.focus();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tool-icon mb-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "pr-4 font-display text-2xl leading-snug",
					children: entry ? {
						terms: "A thoughtful approach to Vedic wisdom",
						contact: "Get in touch",
						about: "Ancient Vedic wisdom. A new perspective."
					}[entry] : "Kundli AI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Explore at your own pace, with clarity and care." })] }),
				entry === "terms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-note space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Kundli AI offers traditional Vedic Jyotish perspectives for reflection and personal insight. Astrology is a traditional framework, not a scientifically established method of predicting personal outcomes." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Do not rely on astrological interpretations for medical, legal, financial, or other high-stakes decisions. Seek qualified professional advice where appropriate." })]
				}),
				entry === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "modal-note",
					children: "Our verified support contact will be added before public launch. No contact form is collecting messages right now."
				}),
				entry === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "modal-note",
					children: "Kundli AI brings authentic Vedic Jyotish traditions into a calm, accessible experience. Our aim is self-understanding, not fear-based prediction: clear explanations of Rashi, Lagna, Nakshatra, Dasha, and Upaya with room for your own perspective."
				})
			]
		})
	});
}
function AuthDialog({ open, mode, onOpenChange, onModeChange, notice, onAuthSuccess }) {
	const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
	const returnFocus = (0, import_react.useRef)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [serverError, setServerError] = (0, import_react.useState)("");
	const [statusMessage, setStatusMessage] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [signupEmail, setSignupEmail] = (0, import_react.useState)("");
	const [signupPassword, setSignupPassword] = (0, import_react.useState)("");
	const [signupErrors, setSignupErrors] = (0, import_react.useState)({});
	const [loginEmail, setLoginEmail] = (0, import_react.useState)("");
	const [loginPassword, setLoginPassword] = (0, import_react.useState)("");
	const [loginErrors, setLoginErrors] = (0, import_react.useState)({});
	const [forgotOpen, setForgotOpen] = (0, import_react.useState)(false);
	const [forgotEmail, setForgotEmail] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (open) {
			setServerError("");
			setStatusMessage("");
			setSubmitting(false);
			setShowPassword(false);
			setForgotOpen(false);
			setSignupErrors({});
			setLoginErrors({});
		}
	}, [open, mode]);
	const close = () => onOpenChange(false);
	const handleSignUp = async (event) => {
		event.preventDefault();
		setServerError("");
		setStatusMessage("");
		const nameErr = validateName(name);
		const emailErr = validateEmail(signupEmail);
		const passwordErr = validatePassword(signupPassword);
		const errors = {};
		if (nameErr) errors.name = nameErr;
		if (emailErr) errors.email = emailErr;
		if (passwordErr) errors.password = passwordErr;
		setSignupErrors(errors);
		if (nameErr || emailErr || passwordErr) return;
		setSubmitting(true);
		try {
			if ((await signUp(name, signupEmail, signupPassword)).needsEmailConfirmation) {
				setStatusMessage("Account created! Please check your email inbox to confirm your address before signing in.");
				return;
			}
			close();
			onAuthSuccess?.();
		} catch (err) {
			setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleLogin = async (event) => {
		event.preventDefault();
		setServerError("");
		setStatusMessage("");
		const emailErr = validateEmail(loginEmail);
		const pwErr = validatePassword(loginPassword);
		const errors = {};
		if (emailErr) errors.email = emailErr;
		if (pwErr) errors.password = pwErr;
		setLoginErrors(errors);
		if (emailErr || pwErr) return;
		setSubmitting(true);
		try {
			await signIn(loginEmail, loginPassword);
			close();
			onAuthSuccess?.();
		} catch (err) {
			setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleForgotSubmit = async (event) => {
		event.preventDefault();
		setServerError("");
		setStatusMessage("");
		const emailErr = validateEmail(forgotEmail);
		if (emailErr) {
			setServerError(emailErr);
			return;
		}
		setSubmitting(true);
		try {
			await resetPassword(forgotEmail);
			setStatusMessage("Password reset link sent. Please check your email inbox.");
		} catch (err) {
			setServerError(err instanceof Error ? err.message : "Could not send password reset email.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleGoogle = async () => {
		setServerError("");
		setStatusMessage("");
		setSubmitting(true);
		try {
			await signInWithGoogle();
		} catch (err) {
			setServerError(err instanceof Error ? err.message : "Google sign-in is unavailable right now.");
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "auth-dialog",
			onOpenAutoFocus: () => {
				const active = document.activeElement;
				returnFocus.current = active instanceof HTMLElement ? active : null;
			},
			onCloseAutoFocus: (event) => {
				event.preventDefault();
				returnFocus.current?.focus();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tool-icon mb-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl leading-snug",
					children: forgotOpen ? "Reset your password" : mode === "login" ? "Welcome back." : "Your cosmic journey starts here."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: forgotOpen ? "Enter your email and we will send you a password reset link." : mode === "login" ? "Sign in with Supabase Auth to access your saved Jyotish reports and chat history." : "Create an account to save your Astrology Jyotish Reports and Jyotishi conversations." })] }),
				forgotOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleForgotSubmit,
					noValidate: true,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "form-field",
							htmlFor: "forgot-email",
							children: ["Email *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "forgot-email",
								type: "email",
								autoComplete: "email",
								value: forgotEmail,
								onChange: (e) => setForgotEmail(e.target.value),
								placeholder: "you@example.com"
							})]
						}),
						statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "auth-notice",
							role: "status",
							children: statusMessage
						}),
						serverError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "form-error",
							role: "alert",
							children: serverError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "cosmic",
							size: "hero",
							className: "w-full",
							type: "submit",
							disabled: submitting,
							children: [
								submitting ? "Sending link…" : "Send reset link",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "nav",
							type: "button",
							className: "w-full",
							onClick: () => {
								setForgotOpen(false);
								setServerError("");
								setStatusMessage("");
							},
							children: "Back to sign in"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-tabs",
						role: "tablist",
						"aria-label": "Authentication",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							role: "tab",
							"aria-selected": mode === "login",
							className: mode === "login" ? "active" : "",
							onClick: () => onModeChange("login"),
							type: "button",
							children: "Log In"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							role: "tab",
							"aria-selected": mode === "signup",
							className: mode === "signup" ? "active" : "",
							onClick: () => onModeChange("signup"),
							type: "button",
							children: "Create Account"
						})]
					}),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "auth-notice",
						role: "status",
						children: notice
					}),
					statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "auth-notice",
						role: "status",
						children: statusMessage
					}),
					serverError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "form-error",
						role: "alert",
						children: serverError
					}),
					mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSignUp,
						noValidate: true,
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "form-field",
								htmlFor: "signup-name",
								children: [
									"Full Name *",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "signup-name",
										autoComplete: "name",
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: "Your full name",
										maxLength: 100,
										"aria-invalid": !!signupErrors.name
									}),
									signupErrors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-error",
										children: signupErrors.name
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "form-field",
								htmlFor: "signup-email",
								children: [
									"Email *",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "signup-email",
										type: "email",
										autoComplete: "email",
										value: signupEmail,
										onChange: (e) => setSignupEmail(e.target.value),
										placeholder: "you@example.com",
										"aria-invalid": !!signupErrors.email
									}),
									signupErrors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-error",
										children: signupErrors.email
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "form-field",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "signup-password",
										children: "Password *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "password-field",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "signup-password",
											type: showPassword ? "text" : "password",
											autoComplete: "new-password",
											value: signupPassword,
											onChange: (e) => setSignupPassword(e.target.value),
											placeholder: "At least 8 characters",
											"aria-invalid": !!signupErrors.password
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "password-toggle",
											onClick: () => setShowPassword((s) => !s),
											"aria-label": showPassword ? "Hide password" : "Show password",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
										})]
									}),
									signupErrors.password ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-error",
										children: signupErrors.password
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "password-hint",
										children: [
											"Minimum ",
											8,
											" characters."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "cosmic",
								size: "hero",
								className: "mt-3 w-full",
								type: "submit",
								disabled: submitting,
								children: [
									submitting ? "Creating account…" : "Create account",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "auth-divider",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "or" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "celestial",
								size: "hero",
								className: "google-button w-full",
								type: "button",
								onClick: handleGoogle,
								disabled: submitting,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), "Continue with Google"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "modal-note mt-4 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-1 size-4 shrink-0" }), "Protected by Supabase Auth. Your reports and chat history are scoped exclusively to your account."]
							})
						]
					}),
					mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleLogin,
						noValidate: true,
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "form-field",
								htmlFor: "login-email",
								children: [
									"Email *",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-email",
										type: "email",
										autoComplete: "email",
										value: loginEmail,
										onChange: (e) => setLoginEmail(e.target.value),
										placeholder: "you@example.com",
										"aria-invalid": !!loginErrors.email
									}),
									loginErrors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-error",
										children: loginErrors.email
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "form-field",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "login-password",
										children: "Password *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "password-field",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "login-password",
											type: showPassword ? "text" : "password",
											autoComplete: "current-password",
											value: loginPassword,
											onChange: (e) => setLoginPassword(e.target.value),
											placeholder: "Your password",
											"aria-invalid": !!loginErrors.password
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "password-toggle",
											onClick: () => setShowPassword((s) => !s),
											"aria-label": showPassword ? "Hide password" : "Show password",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
										})]
									}),
									loginErrors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-error",
										children: loginErrors.password
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "auth-row justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "auth-link",
									onClick: () => {
										setForgotOpen(true);
										setForgotEmail(loginEmail);
										setServerError("");
										setStatusMessage("");
									},
									children: "Forgot Password?"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "cosmic",
								size: "hero",
								className: "w-full",
								type: "submit",
								disabled: submitting,
								children: [
									submitting ? "Signing in…" : "Log In",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "auth-divider",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "or" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "celestial",
								size: "hero",
								className: "google-button w-full",
								type: "button",
								onClick: handleGoogle,
								disabled: submitting,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), "Continue with Google"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "modal-note mt-4 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "mt-1 size-4 shrink-0" }), "Signing out immediately clears your active reports and chat messages from this screen."]
							})
						]
					})
				] })
			]
		})
	});
}
function GoogleIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "size-4",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
			})
		]
	});
}
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var jyotishi_avatar_1797619565264_default = "/assets/jyotishi_avatar_1797619565264-CjvS1NeW.jpg";
function JyotishiAvatar({ size = "md", thinking = false, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `jyotishi-avatar jyotishi-avatar-${size} ${thinking ? "is-thinking" : ""} ${className}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "jyotishi-aura" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "jyotishi-orbit-ring" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "jyotishi-frame",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: jyotishi_avatar_1797619565264_default,
					alt: "Jyotishi — Vedic AI Astrologer",
					className: "jyotishi-img",
					decoding: "async"
				})
			}),
			thinking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "jyotishi-status-dot" })
		]
	});
}
/**
* Safely formats basic Markdown returned by AI replies into React elements.
* Never uses dangerouslySetInnerHTML so untrusted AI text cannot inject HTML/JS.
*/
function renderInline(text) {
	return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((token, idx) => {
		if (token.startsWith("**") && token.endsWith("**") && token.length > 4) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: token.slice(2, -2) }, idx);
		if (token.startsWith("*") && token.endsWith("*") && token.length > 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: token.slice(1, -1) }, idx);
		if (token.startsWith("`") && token.endsWith("`") && token.length > 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "formatted-code",
			children: token.slice(1, -1)
		}, idx);
		return token;
	});
}
function FormattedText({ text, className = "" }) {
	const lines = text.replace(/\r\n/g, "\n").split("\n");
	const blocks = [];
	let listItems = [];
	let listType = null;
	let blockKey = 0;
	const flushList = () => {
		if (!listType || listItems.length === 0) return;
		const key = blockKey++;
		if (listType === "ol") blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "formatted-list formatted-ol",
			children: listItems.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: renderInline(item) }, i))
		}, key));
		else blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "formatted-list formatted-ul",
			children: listItems.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: renderInline(item) }, i))
		}, key));
		listItems = [];
		listType = null;
	};
	for (const rawLine of lines) {
		const line = rawLine.trim();
		if (!line) {
			flushList();
			continue;
		}
		if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
			flushList();
			blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "formatted-hr" }, blockKey++));
			continue;
		}
		const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
		if (headingMatch) {
			flushList();
			const level = headingMatch[1]?.length ?? 2;
			const content = headingMatch[2] ?? "";
			if (level <= 2) blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "formatted-h2",
				children: renderInline(content)
			}, blockKey++));
			else blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "formatted-h3",
				children: renderInline(content)
			}, blockKey++));
			continue;
		}
		const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
		if (bulletMatch) {
			if (listType !== "ul") {
				flushList();
				listType = "ul";
			}
			listItems.push(bulletMatch[1] ?? "");
			continue;
		}
		const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
		if (orderedMatch) {
			if (listType !== "ol") {
				flushList();
				listType = "ol";
			}
			listItems.push(orderedMatch[1] ?? "");
			continue;
		}
		flushList();
		blocks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "formatted-p",
			children: renderInline(line)
		}, blockKey++));
	}
	flushList();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `formatted-text ${className}`,
		children: blocks
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var birthDetailsSchema = objectType({
	fullName: stringType().trim().min(2).max(120),
	dateOfBirth: stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter a valid date (YYYY-MM-DD)."),
	birthTime: stringType().max(20).optional().default(""),
	timeUnknown: booleanType().optional().default(false),
	placeOfBirth: stringType().trim().min(2).max(160)
});
var chatTurnSchema = objectType({
	role: enumType(["user", "assistant"]),
	content: stringType().trim().min(1).max(6e3)
});
var askJyotishiSchema = objectType({
	userName: stringType().trim().min(1).max(120),
	birthDetails: birthDetailsSchema.nullable().optional().default(null),
	latestReportText: stringType().max(6e3).nullable().optional().default(null),
	history: arrayType(chatTurnSchema).max(20).optional().default([]),
	message: stringType().trim().min(1).max(2e3)
});
var generateJyotishReportFn = createServerFn({ method: "POST" }).validator(birthDetailsSchema).handler(createSsrRpc("9520deaec0897fb74ad96c8f625097ebab70356d116aba3a1803089f32c2c0cf"));
var askJyotishiFn = createServerFn({ method: "POST" }).validator(askJyotishiSchema).handler(createSsrRpc("9896761d59136135ea461bc2a8ec298543c1ce85d9fa56a57210b1902924a43d"));
function makeId(prefix) {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `${prefix}_${crypto.randomUUID()}`;
	return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
function JyotishReportSection({ isLoggedIn, savedBirthDetails, activeReport, onReportGenerated, onDiscussWithJyotishi, onClearActiveReport, onPromptLogin }) {
	const [fullName, setFullName] = (0, import_react.useState)(savedBirthDetails?.fullName ?? "");
	const [dateOfBirth, setDateOfBirth] = (0, import_react.useState)(savedBirthDetails?.dateOfBirth ?? "");
	const [birthTime, setBirthTime] = (0, import_react.useState)(savedBirthDetails?.birthTime ?? "");
	const [timeUnknown, setTimeUnknown] = (0, import_react.useState)(savedBirthDetails?.timeUnknown ?? false);
	const [placeOfBirth, setPlaceOfBirth] = (0, import_react.useState)(savedBirthDetails?.placeOfBirth ?? "");
	const [generating, setGenerating] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setFullName(savedBirthDetails?.fullName ?? "");
		setDateOfBirth(savedBirthDetails?.dateOfBirth ?? "");
		setBirthTime(savedBirthDetails?.birthTime ?? "");
		setTimeUnknown(savedBirthDetails?.timeUnknown ?? false);
		setPlaceOfBirth(savedBirthDetails?.placeOfBirth ?? "");
	}, [savedBirthDetails]);
	const runGeneration = async () => {
		const trimmedName = fullName.trim();
		const trimmedPlace = placeOfBirth.trim();
		if (trimmedName.length < 2) {
			setError("Please enter your full name (at least 2 characters).");
			return;
		}
		if (!dateOfBirth) {
			setError("Please select your date of birth.");
			return;
		}
		if (trimmedPlace.length < 2) {
			setError("Please enter your place of birth (City, State, Country).");
			return;
		}
		const birthDetails = {
			fullName: trimmedName,
			dateOfBirth,
			birthTime: timeUnknown ? "" : birthTime,
			timeUnknown,
			placeOfBirth: trimmedPlace
		};
		setError("");
		setCopied(false);
		setGenerating(true);
		try {
			const { reportText } = await generateJyotishReportFn({ data: birthDetails });
			await onReportGenerated({
				id: makeId("report"),
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				birthDetails,
				reportText
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Something went wrong while consulting the stars. Please try again.");
		} finally {
			setGenerating(false);
		}
	};
	const handleSubmit = (event) => {
		event.preventDefault();
		runGeneration();
	};
	const handleCopy = async () => {
		if (!activeReport) return;
		const header = [
			`Astrology Jyotish Report — ${activeReport.birthDetails.fullName}`,
			`Date of Birth: ${activeReport.birthDetails.dateOfBirth}`,
			`Birth Time: ${activeReport.birthDetails.timeUnknown ? "Unknown (approximate)" : activeReport.birthDetails.birthTime || "Not specified"}`,
			`Place of Birth: ${activeReport.birthDetails.placeOfBirth}`,
			""
		].join("\n");
		try {
			await navigator.clipboard.writeText(`${header}\n${activeReport.reportText}`);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2500);
		} catch {
			setError("Copy is unavailable in this browser. You can select and copy the report text.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "jyotish-report",
		className: "section band",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "eyebrow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Vedic Jyotish Blueprint"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Generate My Report" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Share your birth details to receive an authentic Vedic Astrology Jyotish Report covering Janma Rashi, Lagna, Nakshatra, Vimshottari Dasha, life themes, and Upaya." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "jyotish-workspace",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "jyotish-form-card",
						onSubmit: handleSubmit,
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "jyotish-form-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Your Birth Details" }), isLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "free-badge",
									children: "✦ AUTO-SAVED TO YOUR PROFILE"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "jyotish-form-grid",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "form-field m-0",
										htmlFor: "jyotish-name",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "field-label",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-3.5" }), " Full Name *"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "jyotish-name",
											type: "text",
											autoComplete: "name",
											value: fullName,
											onChange: (e) => setFullName(e.target.value),
											placeholder: "e.g., Aarav Sharma",
											maxLength: 100,
											disabled: generating
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "form-field m-0",
										htmlFor: "jyotish-dob",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "field-label",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3.5" }), " Date of Birth *"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "jyotish-dob",
											type: "date",
											value: dateOfBirth,
											onChange: (e) => setDateOfBirth(e.target.value),
											disabled: generating
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "form-field m-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "field-label",
												htmlFor: "jyotish-time",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), " Approximate Birth Time"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "jyotish-time",
												type: "time",
												value: birthTime,
												onChange: (e) => setBirthTime(e.target.value),
												disabled: generating || timeUnknown
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "time-unknown-toggle",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
													checked: timeUnknown,
													onCheckedChange: (checked) => {
														const next = Boolean(checked);
														setTimeUnknown(next);
														if (next) setBirthTime("");
													},
													disabled: generating
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exact birth time is unknown" })]
											}),
											timeUnknown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "time-unknown-note",
												children: "Without exact birth time, Janma Rashi & Nakshatra themes are still explored, while Lagna (Ascendant) and house positions will be noted as approximate."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "form-field m-0",
										htmlFor: "jyotish-place",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "field-label",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }), " Place of Birth (City / State / Country) *"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "jyotish-place",
											type: "text",
											value: placeOfBirth,
											onChange: (e) => setPlaceOfBirth(e.target.value),
											placeholder: "e.g., Pune, Maharashtra, India",
											maxLength: 140,
											disabled: generating
										})]
									})
								]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "jyotish-alert",
								role: "alert",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "celestial",
									size: "sm",
									onClick: () => void runGeneration(),
									disabled: generating,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {}), " Retry"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "jyotish-form-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "cosmic",
									size: "hero",
									type: "submit",
									disabled: generating,
									className: "w-full sm:w-auto",
									children: generating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Consulting the stars…" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Generate My Report ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})] })
								}), !isLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "auth-link text-xs",
									onClick: onPromptLogin,
									children: "Log in or sign up to auto-save reports privately"
								})]
							})
						]
					}),
					generating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "jyotish-loading-card",
						role: "status",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
								size: "lg",
								thinking: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Consulting the stars…" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Jyotishi is preparing your Vedic birth blueprint — Janma Rashi, Lagna, Nakshatra, Graha Sthiti, and Vimshottari Dasha." })
						]
					}),
					!generating && activeReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "jyotish-report-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "jyotish-report-header",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, { size: "sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "eyebrow",
											children: "Astrology Jyotish Report"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: activeReport.birthDetails.fullName }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "report-meta",
											children: [
												activeReport.birthDetails.dateOfBirth,
												" ·",
												" ",
												activeReport.birthDetails.timeUnknown ? "Time unknown (approximate)" : activeReport.birthDetails.birthTime || "Time not specified",
												" ",
												"· ",
												activeReport.birthDetails.placeOfBirth
											]
										})
									] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "jyotish-report-body",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormattedText, { text: activeReport.reportText })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "jyotish-report-footer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cosmic",
										onClick: onDiscussWithJyotishi,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Discuss With Jyotishi"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "celestial",
										onClick: () => void handleCopy(),
										children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), copied ? "Copied" : "Copy Report"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										onClick: onClearActiveReport,
										children: "New Reading"
									}),
									isLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "report-saved-note",
										children: [
											"Saved privately to your account ·",
											" ",
											new Date(activeReport.createdAt).toLocaleDateString("en-US", {
												month: "short",
												day: "numeric",
												year: "numeric"
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "auth-link text-xs",
										onClick: onPromptLogin,
										children: "Sign in to save future reports to your private profile"
									})
								]
							})
						]
					})
				]
			})]
		})
	});
}
function formatDate(iso) {
	try {
		return new Date(iso).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		});
	} catch {
		return "";
	}
}
function SavedHistorySection({ userName, reports, chatMessages, activeReportId, loading = false, onOpenReport, onDeleteReport, onOpenChat, onClearChatHistory }) {
	const firstName = userName.trim().split(" ")[0] || "Seeker";
	const userQuestions = chatMessages.filter((m) => m.role === "user").slice(-5).reverse();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "saved-history",
		className: "section site-container",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-heading",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "eyebrow",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}),
						" Private to ",
						firstName
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Saved Reports & History" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your saved Astrology Jyotish Reports and Jyotishi messages sync privately to your account and clear immediately when you log out." })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "history-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "history-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "history-panel-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Jyotish Reports" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "history-count",
						children: reports.length
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "history-empty",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading your saved Jyotish reports…" })
				}) : reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "history-empty",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No saved reports yet. Generate your Astrology Jyotish Report above to save it here automatically." })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "history-list",
					children: reports.map((report) => {
						const isActive = report.id === activeReportId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `history-item ${isActive ? "is-active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "history-item-main",
								onClick: () => onOpenReport(report),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "history-item-title",
									children: report.birthDetails.fullName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "history-item-meta",
									children: [
										report.birthDetails.dateOfBirth,
										" · ",
										report.birthDetails.placeOfBirth,
										" ·",
										" ",
										formatDate(report.createdAt)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								className: "history-delete",
								"aria-label": `Delete report for ${report.birthDetails.fullName}`,
								title: "Delete report",
								onClick: () => onDeleteReport(report.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}, report.id);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "history-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "history-panel-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 text-cyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Jyotishi Chat History" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "celestial",
							size: "sm",
							onClick: onOpenChat,
							children: "Open Chat"
						}), chatMessages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon",
							className: "history-delete",
							"aria-label": "Clear chat history",
							title: "Clear chat history",
							onClick: onClearChatHistory,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})]
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "history-empty",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading your Jyotishi chat history…" })
				}) : chatMessages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "history-empty",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No saved messages yet. Open Jyotishi to ask questions about your Janma Rashi, Nakshatra, Dasha, or Upaya." })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "history-list",
					children: userQuestions.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "history-item",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "history-item-main",
							onClick: onOpenChat,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "history-item-title",
								children: msg.content
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "history-item-meta",
								children: formatDate(msg.createdAt)
							})]
						})
					}, msg.id))
				})]
			})]
		})]
	});
}
var STARTER_PROMPTS = [
	"What does my Janma Rashi say about my strengths?",
	"How should I approach my current Vimshottari Dasha?",
	"Suggest gentle daily Vedic remedies (Upaya) for clarity"
];
function JyotishiChatDialog({ open, onOpenChange, userName, birthDetails, reports, messages, onAppendMessage, onClearHistory }) {
	const [input, setInput] = (0, import_react.useState)("");
	const [thinking, setThinking] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [lastFailedText, setLastFailedText] = (0, import_react.useState)(null);
	const endRef = (0, import_react.useRef)(null);
	const textareaRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		open,
		messages.length,
		thinking
	]);
	(0, import_react.useEffect)(() => {
		if (!open) {
			setError("");
			setLastFailedText(null);
		}
	}, [open]);
	const sendMessage = async (rawText, skipPersistUser = false) => {
		const text = rawText.trim();
		if (!text || thinking) return;
		setError("");
		setLastFailedText(null);
		setThinking(true);
		if (!skipPersistUser) setInput("");
		try {
			if (!skipPersistUser) await onAppendMessage("user", text);
			const history = messages.slice(-16).map((m) => ({
				role: m.role,
				content: m.content
			}));
			const { reply } = await askJyotishiFn({ data: {
				userName,
				birthDetails: birthDetails ?? null,
				latestReportText: reports[0]?.reportText ?? null,
				history,
				message: text
			} });
			await onAppendMessage("assistant", reply);
		} catch (err) {
			setLastFailedText(text);
			setError(err instanceof Error ? err.message : "Jyotishi could not respond just now. Please wait a moment and try again.");
		} finally {
			setThinking(false);
		}
	};
	const handleSubmit = (event) => {
		event.preventDefault();
		sendMessage(input);
	};
	const handleKeyDown = (event) => {
		if (event.key === "Enter" && !event.shiftKey) {
			event.preventDefault();
			sendMessage(input);
		}
	};
	const hasSavedChart = reports.length > 0 || Boolean(birthDetails);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "jyotishi-dialog",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Jyotishi — Vedic AI Astrologer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Consult Jyotishi with your saved birth details and Jyotish reports automatically in context." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "jyotishi-shell jyotishi-shell-single",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "jyotishi-main",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "jyotishi-header flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
									size: "sm",
									thinking
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "jyotishi-badge",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jyotishi • Vedic AI Astrologer" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "jyotishi-status",
										children: thinking ? "Consulting the stars…" : hasSavedChart ? `Aware of ${birthDetails?.fullName ?? reports[0]?.birthDetails.fullName ?? userName}'s saved Jyotish profile` : "Ready for your Vedic Jyotish questions"
									})]
								})]
							}), messages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "ghost",
								size: "sm",
								className: "shrink-0 text-xs text-muted-foreground hover:text-destructive",
								disabled: thinking,
								onClick: () => {
									setError("");
									setLastFailedText(null);
									onClearHistory();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), " Clear chat"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "jyotishi-messages",
							children: [
								messages.length === 0 && !thinking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "jyotishi-welcome",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
											size: "lg",
											thinking: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
											"Namaste, ",
											userName.trim().split(" ")[0] || "Seeker",
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: hasSavedChart ? "I have your saved birth details and Jyotish report close at hand. Ask about your Janma Rashi, Nakshatra, Vimshottari Dasha, career, relationships, or Vedic remedies." : "I am Jyotishi, your Vedic AI Astrologer. Ask me anything about Vedic Jyotish, or generate your Astrology Jyotish Report so I can remember your chart personally." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "jyotishi-starters",
											children: STARTER_PROMPTS.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "jyotishi-starter-btn",
												onClick: () => void sendMessage(prompt),
												children: prompt
											}, prompt))
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [messages.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `jyotishi-msg jyotishi-msg-${msg.role}`,
									children: [msg.role === "assistant" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
										size: "sm",
										className: "mt-0.5 shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "jyotishi-bubble",
										children: msg.role === "assistant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormattedText, { text: msg.content }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "whitespace-pre-wrap",
											children: msg.content
										})
									})]
								}, msg.id)), thinking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "jyotishi-msg jyotishi-msg-assistant",
									role: "status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
										size: "sm",
										thinking: true,
										className: "mt-0.5 shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "jyotishi-bubble jyotishi-thinking-bubble",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "thinking-dots",
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Consulting the stars / Thinking…" })]
									})]
								})] }),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "jyotish-alert mx-auto max-w-xl",
									role: "alert",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error }), lastFailedText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "celestial",
										size: "sm",
										disabled: thinking,
										onClick: () => void sendMessage(lastFailedText, true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {}), " Retry"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "jyotishi-composer",
							onSubmit: handleSubmit,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								ref: textareaRef,
								value: input,
								onChange: (e) => setInput(e.target.value),
								onKeyDown: handleKeyDown,
								placeholder: "Ask Jyotishi about your Rashi, Nakshatra, Dasha, career, relationships, or Upaya…",
								rows: 1,
								disabled: thinking,
								"aria-label": "Message Jyotishi"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "cosmic",
								size: "icon",
								disabled: thinking || !input.trim(),
								"aria-label": "Send message",
								className: "h-11 w-11 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
							})]
						})
					]
				})
			})]
		})
	});
}
var rashis = [
	[
		"मेष",
		"Mesha",
		"♈",
		"Ram"
	],
	[
		"वृषभ",
		"Vrishabha",
		"♉",
		"Bull"
	],
	[
		"मिथुन",
		"Mithuna",
		"♊",
		"Twins"
	],
	[
		"कर्क",
		"Karka",
		"♋",
		"Crab"
	],
	[
		"सिंह",
		"Simha",
		"♌",
		"Lion"
	],
	[
		"कन्या",
		"Kanya",
		"♍",
		"Maiden"
	],
	[
		"तुला",
		"Tula",
		"♎",
		"Scales"
	],
	[
		"वृश्चिक",
		"Vrishchika",
		"♏",
		"Scorpion"
	],
	[
		"धनु",
		"Dhanu",
		"♐",
		"Archer"
	],
	[
		"मकर",
		"Makara",
		"♑",
		"Makara"
	],
	[
		"कुम्भ",
		"Kumbha",
		"♒",
		"Water bearer"
	],
	[
		"मीन",
		"Meena",
		"♓",
		"Fish"
	]
];
function angularDelta(previous, current) {
	return (current - previous + 540) % 360 - 180;
}
var SPIN_RING_THRESHOLD = .54;
function isSpinRingPoint(radiusNorm, threshold = SPIN_RING_THRESHOLD) {
	return radiusNorm >= threshold;
}
function clampSpinSpeed(speed, limit = 220) {
	return Math.max(-limit, Math.min(limit, speed));
}
var MAX_WHEEL_DPR = 1.5;
function capDevicePixelRatio(rawDpr, maxDpr = MAX_WHEEL_DPR) {
	return Math.min(typeof rawDpr === "number" && Number.isFinite(rawDpr) && rawDpr > 0 ? rawDpr : 1, maxDpr);
}
var grahas = [
	"सूर्य",
	"चन्द्र",
	"मंगल",
	"बुध",
	"गुरु",
	"शुक्र",
	"शनि",
	"राहु",
	"केतु"
];
var DEPTH_LAYERS = [
	{
		z: -14,
		isBevel: true,
		isMidNeon: false
	},
	{
		z: -7,
		isBevel: false,
		isMidNeon: false
	},
	{
		z: 0,
		isBevel: false,
		isMidNeon: true
	},
	{
		z: 7,
		isBevel: false,
		isMidNeon: false
	},
	{
		z: 14,
		isBevel: true,
		isMidNeon: false
	}
];
var DEFAULT_TILT_X = 16;
var DEFAULT_TILT_Y = -12;
var BASE_SPIN_SPEED = 4.2;
var FLICK_BOOST_SPEED = 54;
var WEBGL_PROBE_TIMEOUT_MS = 120;
var SOFTWARE_RENDERER_RE = /swiftshader|llvmpipe|software|basic render driver/i;
var point = (radius, degrees) => {
	const angle = degrees * Math.PI / 180;
	return {
		x: Number((300 + radius * Math.cos(angle)).toFixed(4)),
		y: Number((300 + radius * Math.sin(angle)).toFixed(4))
	};
};
function shouldUseLite2DFallback(cappedDpr) {
	if (typeof window === "undefined" || typeof document === "undefined") return false;
	if (typeof CSS !== "undefined" && !CSS.supports("transform-style", "preserve-3d")) return true;
	let canvas = null;
	let gl = null;
	try {
		canvas = document.createElement("canvas");
		const size = Math.max(8, Math.round(16 * cappedDpr));
		canvas.width = size;
		canvas.height = size;
		const startedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
		gl = canvas.getContext("webgl", {
			alpha: false,
			antialias: false,
			depth: false,
			stencil: false,
			failIfMajorPerformanceCaveat: true,
			powerPreference: "low-power"
		});
		const elapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt;
		if (!gl || elapsedMs > WEBGL_PROBE_TIMEOUT_MS) return true;
		const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
		if (debugInfo) {
			const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? "");
			if (SOFTWARE_RENDERER_RE.test(renderer)) return true;
		}
		return false;
	} catch {
		return true;
	} finally {
		try {
			gl?.getExtension("WEBGL_lose_context")?.loseContext();
		} catch {}
		if (canvas) {
			canvas.width = 0;
			canvas.height = 0;
		}
	}
}
function RashiChakraArt({ side, rotorRef }) {
	const baseId = `obsidianFace-${side}`;
	const rimId = `neonRimGrad-${side}`;
	const haloId = `coreHalo-${side}`;
	const ringGlowId = `ringAura-${side}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "vedic-wheel-svg",
		viewBox: "0 0 600 600",
		children: [
			side === "front" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", {
				id: "vedic-wheel-title",
				children: "3D Vedic Rashi Chakra medallion"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("desc", {
				id: "vedic-wheel-desc",
				children: "Thick solid 3D cosmic medallion showing the twelve Hindu rashis from Mesha to Meena, sacred geometry, nine grahas, and an upright central Om symbol on both faces. Drag the outer rim to spin clockwise or counterclockwise, or drag the inner body to tilt across X and Y axes."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: baseId,
					cx: "50%",
					cy: "42%",
					r: "58%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#321562"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "48%",
							stopColor: "#180a36"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "82%",
							stopColor: "#0d0420"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#060212"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: rimId,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#ff8be8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "35%",
							stopColor: "#b884ff"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "68%",
							stopColor: "#ee62ff"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#ffa9ee"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: haloId,
					cx: "50%",
					cy: "50%",
					r: "50%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#ff7ce5",
							stopOpacity: "0.46"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "52%",
							stopColor: "#a855f7",
							stopOpacity: "0.24"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#0e0522",
							stopOpacity: "0"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: ringGlowId,
					cx: "50%",
					cy: "50%",
					r: "50%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "72%",
							stopColor: "#b07cff",
							stopOpacity: "0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "88%",
							stopColor: "#e84eff",
							stopOpacity: "0.16"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "96%",
							stopColor: "#ff7ce5",
							stopOpacity: "0.22"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#ff7ce5",
							stopOpacity: "0"
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "294",
				fill: `url(#${baseId})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "294",
				fill: `url(#${ringGlowId})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "292",
				fill: "none",
				stroke: `url(#${rimId})`,
				strokeWidth: "11",
				opacity: "0.24",
				className: "wheel-outer-rim-aura"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "292",
				fill: "none",
				stroke: `url(#${rimId})`,
				strokeWidth: "4",
				className: "wheel-outer-rim"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "283",
				className: "wheel-ring-violet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "wheel-rotor",
				ref: rotorRef,
				children: [
					[
						276,
						268,
						253,
						241,
						185,
						174,
						139,
						103
					].map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "300",
						cy: "300",
						r,
						className: i === 0 || i === 3 ? "wheel-ring-pink" : i % 2 === 0 ? "wheel-ring-violet" : "wheel-ring-magenta"
					}, r)),
					Array.from({ length: 120 }, (_, i) => {
						const a = point(i % 5 === 0 ? 256 : 263, i * 3);
						const b = point(268, i * 3);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: a.x,
							y1: a.y,
							x2: b.x,
							y2: b.y,
							className: i % 5 === 0 ? "wheel-tick-pink" : "wheel-tick-violet"
						}, i);
					}),
					rashis.map(([hindi, latin, symbol, meaning], i) => {
						const angle = i * 30 - 90;
						const glyph = point(227, angle);
						const name = point(196, angle);
						const start = point(185, angle - 15);
						const end = point(253, angle - 15);
						const dot = point(276, angle);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							className: `wheel-sign wheel-sign-${i % 3}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: `${latin} — ${hindi} — ${meaning}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: start.x,
									y1: start.y,
									x2: end.x,
									y2: end.y,
									className: "wheel-divider"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: dot.x,
									cy: dot.y,
									r: "5.5",
									className: "wheel-star-halo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: dot.x,
									cy: dot.y,
									r: "2.8",
									className: "wheel-star-neon"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: glyph.x,
									y: glyph.y,
									className: "wheel-glyph-neon",
									textAnchor: "middle",
									dominantBaseline: "central",
									children: `${symbol}\uFE0E`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: name.x,
									y: name.y,
									className: "wheel-rashi-neon",
									textAnchor: "middle",
									dominantBaseline: "central",
									lang: "hi",
									children: hindi
								})
							]
						}, latin);
					}),
					Array.from({ length: 12 }, (_, i) => {
						const p = point(103, i * 30 - 90);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: p.x,
							cy: p.y,
							r: "52",
							className: "wheel-petal-neon"
						}, i);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "300,145 434,377 166,377",
						className: "wheel-sacred-violet-aura"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "300,455 166,223 434,223",
						className: "wheel-sacred-magenta-aura"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "300,145 434,377 166,377",
						className: "wheel-sacred-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "300,455 166,223 434,223",
						className: "wheel-sacred-magenta"
					}),
					grahas.map((graha, i) => {
						const p = point(158, i * 40 - 90);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: p.x,
							y: p.y,
							textAnchor: "middle",
							dominantBaseline: "central",
							className: "wheel-graha-neon",
							lang: "hi",
							children: graha
						}, graha);
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "88",
				fill: `url(#${haloId})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "54",
				className: "wheel-center-obsidian"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "46",
				className: "wheel-ring-pink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "39",
				className: "wheel-ring-violet"
			})
		]
	});
}
function VedicWheel() {
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [spinDir, setSpinDir] = (0, import_react.useState)(1);
	const [lite2D, setLite2D] = (0, import_react.useState)(false);
	const [dprCap, setDprCap] = (0, import_react.useState)(1);
	const sceneRef = (0, import_react.useRef)(null);
	const pivotRef = (0, import_react.useRef)(null);
	const frontRotorRef = (0, import_react.useRef)(null);
	const backRotorRef = (0, import_react.useRef)(null);
	const wakeLoopRef = (0, import_react.useRef)(null);
	const motionRef = (0, import_react.useRef)({
		spinZ: 0,
		spinDir: 1,
		spinSpeed: BASE_SPIN_SPEED,
		targetTiltX: DEFAULT_TILT_X,
		targetTiltY: DEFAULT_TILT_Y,
		currentTiltX: DEFAULT_TILT_X,
		currentTiltY: DEFAULT_TILT_Y,
		lastAppliedSpinZ: NaN,
		lastAppliedTiltX: NaN,
		lastAppliedTiltY: NaN,
		velX: 0,
		velY: 0,
		paused: false,
		reduced: false,
		inView: true,
		tabVisible: true,
		lite2D: false
	});
	const dragRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const capped = capDevicePixelRatio(window.devicePixelRatio);
		setDprCap(capped);
		const useLite = shouldUseLite2DFallback(capped);
		motionRef.current.lite2D = useLite;
		setLite2D(useLite);
		if (useLite && pivotRef.current) {
			pivotRef.current.style.transform = "none";
			motionRef.current.lastAppliedTiltX = NaN;
			motionRef.current.lastAppliedTiltY = NaN;
		}
	}, []);
	(0, import_react.useEffect)(() => {
		const applyTransforms = () => {
			const s = motionRef.current;
			if (pivotRef.current) {
				if (s.lite2D) {
					if (pivotRef.current.style.transform !== "none") pivotRef.current.style.transform = "none";
				} else if (Number.isNaN(s.lastAppliedTiltX) || Math.abs(s.currentTiltX - s.lastAppliedTiltX) >= .02 || Math.abs(s.currentTiltY - s.lastAppliedTiltY) >= .02) {
					s.lastAppliedTiltX = s.currentTiltX;
					s.lastAppliedTiltY = s.currentTiltY;
					pivotRef.current.style.transform = `rotateX(${s.currentTiltX.toFixed(2)}deg) rotateY(${s.currentTiltY.toFixed(2)}deg)`;
				}
			}
			if (Number.isNaN(s.lastAppliedSpinZ) || Math.abs(s.spinZ - s.lastAppliedSpinZ) >= .02) {
				s.lastAppliedSpinZ = s.spinZ;
				const rot = `rotate(${s.spinZ.toFixed(2)} 300 300)`;
				frontRotorRef.current?.setAttribute("transform", rot);
				if (!s.lite2D) backRotorRef.current?.setAttribute("transform", rot);
			}
		};
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		let frame = 0;
		let previous = 0;
		const setAnimatingFlag = (active) => {
			if (sceneRef.current) sceneRef.current.dataset["animating"] = active ? "true" : "false";
		};
		const shouldKeepRunning = () => {
			const s = motionRef.current;
			if (!s.inView || !s.tabVisible) return false;
			if (dragRef.current) return true;
			if (!s.paused && !s.reduced) return true;
			if (!s.lite2D) {
				const hasTiltVelocity = Math.abs(s.velX) > .08 || Math.abs(s.velY) > .08;
				const hasPendingTilt = Math.abs(s.targetTiltX - s.currentTiltX) > .03 || Math.abs(s.targetTiltY - s.currentTiltY) > .03;
				return hasTiltVelocity || hasPendingTilt;
			}
			return false;
		};
		const stopLoop = () => {
			if (frame) {
				cancelAnimationFrame(frame);
				frame = 0;
			}
			previous = 0;
			setAnimatingFlag(false);
		};
		const animate = (time) => {
			frame = 0;
			const s = motionRef.current;
			const elapsed = previous ? Math.min(time - previous, 50) / 1e3 : 0;
			previous = time;
			const isSpinDragging = dragRef.current?.mode === "spin";
			const isTiltDragging = dragRef.current?.mode === "tilt";
			if (!s.paused && !s.reduced && !isSpinDragging && elapsed > 0) {
				s.spinZ = (s.spinZ + s.spinSpeed * elapsed) % 360;
				const cruiseSpeed = s.spinDir * BASE_SPIN_SPEED;
				s.spinSpeed += (cruiseSpeed - s.spinSpeed) * (1 - Math.exp(-1.8 * elapsed));
			}
			if (!s.lite2D) {
				if (!isTiltDragging && (Math.abs(s.velX) > .08 || Math.abs(s.velY) > .08)) {
					s.targetTiltX += s.velX * elapsed;
					s.targetTiltY += s.velY * elapsed;
					const decay = Math.pow(.06, elapsed);
					s.velX *= decay;
					s.velY *= decay;
				}
				const follow = 1 - Math.exp(-16 * Math.max(elapsed, .001));
				s.currentTiltX += (s.targetTiltX - s.currentTiltX) * follow;
				s.currentTiltY += (s.targetTiltY - s.currentTiltY) * follow;
			}
			applyTransforms();
			if (shouldKeepRunning()) frame = requestAnimationFrame(animate);
			else {
				previous = 0;
				setAnimatingFlag(false);
			}
		};
		const startLoop = () => {
			applyTransforms();
			if (!frame && shouldKeepRunning()) {
				previous = 0;
				setAnimatingFlag(true);
				frame = requestAnimationFrame(animate);
			} else if (!shouldKeepRunning()) stopLoop();
		};
		wakeLoopRef.current = startLoop;
		const updatePreference = () => {
			motionRef.current.reduced = preference.matches;
			startLoop();
		};
		updatePreference();
		preference.addEventListener("change", updatePreference);
		const handleVisibility = () => {
			motionRef.current.tabVisible = !document.hidden;
			if (document.hidden) stopLoop();
			else startLoop();
		};
		handleVisibility();
		document.addEventListener("visibilitychange", handleVisibility);
		let observer = null;
		if (typeof IntersectionObserver !== "undefined" && sceneRef.current) {
			observer = new IntersectionObserver((entries) => {
				const entry = entries[0];
				const visible = entry ? entry.isIntersecting : true;
				motionRef.current.inView = visible;
				if (visible) startLoop();
				else stopLoop();
			}, {
				rootMargin: "80px",
				threshold: .01
			});
			observer.observe(sceneRef.current);
		}
		startLoop();
		return () => {
			stopLoop();
			wakeLoopRef.current = null;
			observer?.disconnect();
			document.removeEventListener("visibilitychange", handleVisibility);
			preference.removeEventListener("change", updatePreference);
		};
	}, []);
	const getPointerInfo = (event) => {
		const rect = event.currentTarget.getBoundingClientRect();
		const cx = event.clientX - rect.left - rect.width / 2;
		const cy = event.clientY - rect.top - rect.height / 2;
		const halfWidth = Math.max(rect.width / 2, 1);
		return {
			x: event.clientX,
			y: event.clientY,
			angle: Math.atan2(cy, cx) * 180 / Math.PI,
			radiusNorm: Math.hypot(cx, cy) / halfWidth
		};
	};
	const startDrag = (event) => {
		if (event.pointerType === "mouse" && event.button !== 0 || dragRef.current) return;
		const info = getPointerInfo(event);
		event.currentTarget.setPointerCapture(event.pointerId);
		event.currentTarget.dataset["dragging"] = "true";
		const mode = motionRef.current.lite2D || isSpinRingPoint(info.radiusNorm) ? "spin" : "tilt";
		event.currentTarget.dataset["dragMode"] = mode;
		dragRef.current = {
			id: event.pointerId,
			mode,
			lastX: info.x,
			lastY: info.y,
			lastAngle: info.angle,
			lastTime: event.timeStamp,
			smoothSpinVel: 0
		};
		if (mode === "tilt") {
			motionRef.current.velX = 0;
			motionRef.current.velY = 0;
		}
		wakeLoopRef.current?.();
	};
	const moveDrag = (event) => {
		const active = dragRef.current;
		if (!active) {
			if (event.pointerType === "mouse") {
				const hover = getPointerInfo(event);
				event.currentTarget.dataset["hoverZone"] = motionRef.current.lite2D || isSpinRingPoint(hover.radiusNorm) ? "spin" : "tilt";
			}
			return;
		}
		if (active.id !== event.pointerId) return;
		const info = getPointerInfo(event);
		const dt = Math.max((event.timeStamp - active.lastTime) / 1e3, .016);
		const s = motionRef.current;
		let nextSmoothSpinVel = active.smoothSpinVel;
		if (active.mode === "spin") {
			const step = Math.max(-30, Math.min(30, angularDelta(active.lastAngle, info.angle)));
			s.spinZ = (s.spinZ + step) % 360;
			const instantVel = clampSpinSpeed(step / dt);
			nextSmoothSpinVel = active.smoothSpinVel * .55 + instantVel * .45;
			if (Math.abs(step) >= .4) {
				const nextDir = step >= 0 ? 1 : -1;
				if (s.spinDir !== nextDir) {
					s.spinDir = nextDir;
					setSpinDir(nextDir);
				}
			}
		} else {
			const dx = info.x - active.lastX;
			const dy = info.y - active.lastY;
			const sensitivity = .44;
			s.targetTiltY += dx * sensitivity;
			s.targetTiltX -= dy * sensitivity;
			s.velY = Math.max(-140, Math.min(140, dx * sensitivity / dt));
			s.velX = Math.max(-140, Math.min(140, -dy * sensitivity / dt));
		}
		dragRef.current = {
			...active,
			lastX: info.x,
			lastY: info.y,
			lastAngle: info.angle,
			lastTime: event.timeStamp,
			smoothSpinVel: nextSmoothSpinVel
		};
		wakeLoopRef.current?.();
	};
	const endDrag = (event) => {
		const active = dragRef.current;
		if (!active || active.id !== event.pointerId) return;
		const s = motionRef.current;
		if (active.mode === "spin") if (Math.abs(active.smoothSpinVel) > 8) {
			s.spinSpeed = clampSpinSpeed(active.smoothSpinVel);
			const dir = active.smoothSpinVel >= 0 ? 1 : -1;
			s.spinDir = dir;
			setSpinDir(dir);
		} else s.spinSpeed = s.spinDir * BASE_SPIN_SPEED;
		dragRef.current = null;
		event.currentTarget.dataset["dragging"] = "false";
		delete event.currentTarget.dataset["dragMode"];
		if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
		wakeLoopRef.current?.();
	};
	const leaveStage = (event) => {
		if (!dragRef.current) delete event.currentTarget.dataset["hoverZone"];
	};
	const triggerSpinDirection = (dir) => {
		const s = motionRef.current;
		s.spinDir = dir;
		s.spinSpeed = dir * FLICK_BOOST_SPEED;
		s.paused = false;
		setSpinDir(dir);
		setPaused(false);
		wakeLoopRef.current?.();
	};
	const resetView = () => {
		const s = motionRef.current;
		s.targetTiltX = DEFAULT_TILT_X;
		s.targetTiltY = DEFAULT_TILT_Y;
		s.velX = 0;
		s.velY = 0;
		wakeLoopRef.current?.();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: sceneRef,
		className: `vedic-wheel-scene ${lite2D ? "is-lite-2d" : ""}`,
		"data-paused": paused,
		"data-render-mode": lite2D ? "2d-fallback" : "3d",
		"data-dpr-cap": dprCap.toFixed(2),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wheel-3d-stage",
			onPointerDown: startDrag,
			onPointerMove: moveDrag,
			onPointerUp: endDrag,
			onPointerCancel: endDrag,
			onPointerLeave: leaveStage,
			onLostPointerCapture: endDrag,
			role: "img",
			"aria-labelledby": "vedic-wheel-title vedic-wheel-desc",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "wheel-back-glow",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wheel-medallion-pivot",
				ref: pivotRef,
				children: [
					!lite2D && DEPTH_LAYERS.map(({ z, isBevel, isMidNeon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `wheel-depth-slice ${isBevel ? "is-bevel" : ""} ${isMidNeon ? "is-mid-neon" : ""}`,
						style: { transform: `translateZ(${z}px)` },
						"aria-hidden": "true"
					}, z)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "wheel-face wheel-face-front",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RashiChakraArt, {
							side: "front",
							rotorRef: frontRotorRef
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "wheel-core-float",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "hi",
								children: "ॐ"
							})
						})]
					}),
					!lite2D && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "wheel-face wheel-face-back",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RashiChakraArt, {
							side: "back",
							rotorRef: backRotorRef
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "wheel-core-float",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "hi",
								children: "ॐ"
							})
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wheel-caption",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"राशि चक्र ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "·"
					}),
					" ",
					lite2D ? "DRAG RING: SPIN" : "INNER: TILT · RING: SPIN"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "wheel-motion",
					"aria-label": "Spin zodiac wheel anticlockwise",
					"aria-pressed": !paused && spinDir === -1,
					title: "Spin anticlockwise",
					onClick: () => triggerSpinDirection(-1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "wheel-motion",
					"aria-label": paused ? "Play zodiac wheel rotation" : "Pause zodiac wheel rotation",
					"aria-pressed": paused,
					title: paused ? "Play rotation" : "Pause rotation",
					onClick: () => {
						const nextPaused = !paused;
						motionRef.current.paused = nextPaused;
						setPaused(nextPaused);
						wakeLoopRef.current?.();
					},
					children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "wheel-motion",
					"aria-label": "Spin zodiac wheel clockwise",
					"aria-pressed": !paused && spinDir === 1,
					title: "Spin clockwise",
					onClick: () => triggerSpinDirection(1),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {})
				}),
				!lite2D && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					className: "wheel-motion wheel-reset-btn",
					"aria-label": "Reset 3D tilt angle",
					title: "Reset 3D view",
					onClick: resetView,
					children: "Reset"
				})
			]
		})]
	});
}
var cosmic_background_default = "/assets/cosmic-background-CQFat0Ml.jpg";
var JYOTISHI_LOGIN_PROMPT = "Please log in or sign up first to consult Jyotishi, your AI Astrologer.";
function mapReportRow(row) {
	return {
		id: row.id,
		createdAt: row.created_at ?? (/* @__PURE__ */ new Date()).toISOString(),
		birthDetails: {
			fullName: row.full_name,
			dateOfBirth: row.birth_date,
			birthTime: row.birth_time ?? "",
			timeUnknown: Boolean(row.birth_time_unknown),
			placeOfBirth: row.birth_place
		},
		reportText: row.report_content
	};
}
function mapChatRow(row) {
	return {
		id: row.id,
		role: row.role,
		content: row.content,
		createdAt: row.created_at ?? (/* @__PURE__ */ new Date()).toISOString()
	};
}
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "logo",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			className: "logo-img",
			src: "/Kundli AI  Logo.png",
			alt: "Kundli AI",
			width: 1983,
			height: 793,
			decoding: "async",
			fetchPriority: "high"
		})
	});
}
function Index() {
	const { user, signOut } = useAuth();
	const userId = user?.id ?? null;
	const [entry, setEntry] = (0, import_react.useState)(null);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [preview, setPreview] = (0, import_react.useState)("report");
	const [active, setActive] = (0, import_react.useState)("Home");
	const [authOpen, setAuthOpen] = (0, import_react.useState)(false);
	const [authMode, setAuthMode] = (0, import_react.useState)("signup");
	const [authNotice, setAuthNotice] = (0, import_react.useState)("");
	const [inlineNotice, setInlineNotice] = (0, import_react.useState)("");
	const pendingJyotishiRef = (0, import_react.useRef)(false);
	const [reports, setReports] = (0, import_react.useState)([]);
	const [chatMessages, setChatMessages] = (0, import_react.useState)([]);
	const [activeReport, setActiveReport] = (0, import_react.useState)(null);
	const [savedBirthDetails, setSavedBirthDetails] = (0, import_react.useState)(null);
	const [dataLoading, setDataLoading] = (0, import_react.useState)(false);
	const [dataError, setDataError] = (0, import_react.useState)("");
	const [chatOpen, setChatOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let activeLoad = true;
		if (!userId) {
			setReports([]);
			setChatMessages([]);
			setActiveReport(null);
			setSavedBirthDetails(null);
			setDataError("");
			setDataLoading(false);
			setChatOpen(false);
			return;
		}
		setReports([]);
		setChatMessages([]);
		setActiveReport(null);
		setSavedBirthDetails(null);
		setInlineNotice("");
		setAuthNotice("");
		setDataError("");
		if (!isSupabaseConfigured) return;
		setDataLoading(true);
		Promise.all([fetchUserReports(userId), fetchUserChatMessages(userId)]).then(([reportRows, chatRows]) => {
			if (!activeLoad) return;
			const mappedReports = reportRows.map(mapReportRow);
			const mappedChats = chatRows.map(mapChatRow);
			setReports(mappedReports);
			setChatMessages(mappedChats);
			setActiveReport(mappedReports[0] ?? null);
			setSavedBirthDetails(mappedReports[0]?.birthDetails ?? null);
		}).catch((err) => {
			if (!activeLoad) return;
			setDataError(err instanceof Error ? err.message : "Could not load your saved Supabase reports and messages.");
		}).finally(() => {
			if (activeLoad) setDataLoading(false);
		});
		return () => {
			activeLoad = false;
		};
	}, [userId]);
	const scrollToSection = (id) => {
		document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
	};
	const openAuth = (mode, notice = "") => {
		setAuthMode(mode);
		setAuthNotice(notice);
		setAuthOpen(true);
	};
	const handleAuthSuccess = () => {
		setAuthNotice("");
		setInlineNotice("");
		if (pendingJyotishiRef.current) {
			pendingJyotishiRef.current = false;
			setActive("AI Astrologer");
			setChatOpen(true);
			return;
		}
		setActive("Home");
		scrollToSection("home");
	};
	const handleLogout = async () => {
		pendingJyotishiRef.current = false;
		setChatOpen(false);
		setReports([]);
		setChatMessages([]);
		setActiveReport(null);
		setSavedBirthDetails(null);
		setAuthNotice("");
		setInlineNotice("");
		setDataError("");
		setMenu(false);
		setActive("Home");
		try {
			await signOut();
		} catch {}
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const openJyotishi = () => {
		setMenu(false);
		if (!user) {
			pendingJyotishiRef.current = true;
			setInlineNotice(JYOTISHI_LOGIN_PROMPT);
			scrollToSection("account");
			openAuth("login", JYOTISHI_LOGIN_PROMPT);
			return;
		}
		setActive("AI Astrologer");
		setChatOpen(true);
	};
	const handleReportGenerated = async (report) => {
		setActiveReport(report);
		setSavedBirthDetails(report.birthDetails);
		setDataError("");
		if (!userId || !isSupabaseConfigured) return;
		try {
			const persisted = mapReportRow(await insertUserReport({
				user_id: userId,
				full_name: report.birthDetails.fullName,
				birth_date: report.birthDetails.dateOfBirth,
				birth_time: report.birthDetails.timeUnknown ? null : report.birthDetails.birthTime || null,
				birth_time_unknown: report.birthDetails.timeUnknown,
				birth_place: report.birthDetails.placeOfBirth,
				report_content: report.reportText
			}));
			setActiveReport(persisted);
			setReports((prev) => [persisted, ...prev.filter((r) => r.id !== persisted.id)]);
		} catch (err) {
			setDataError(err instanceof Error ? `Report generated, but could not save to Supabase: ${err.message}` : "Report generated, but could not save to Supabase.");
		}
	};
	const handleDeleteReport = async (reportId) => {
		if (!userId || !isSupabaseConfigured) return;
		try {
			await deleteUserReport(userId, reportId);
			setReports((prev) => {
				const next = prev.filter((item) => item.id !== reportId);
				if (activeReport?.id === reportId) {
					setActiveReport(next[0] ?? null);
					setSavedBirthDetails(next[0]?.birthDetails ?? null);
				}
				return next;
			});
		} catch (err) {
			setDataError(err instanceof Error ? err.message : "Could not delete this report.");
		}
	};
	const handleOpenSavedReport = (report) => {
		setActiveReport(report);
		setSavedBirthDetails(report.birthDetails);
		setActive("Jyotish Report");
		scrollToSection("jyotish-report");
	};
	const handleAppendChatMessage = async (role, content) => {
		const optimistic = {
			id: makeId("msg"),
			role,
			content,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		setChatMessages((prev) => [...prev, optimistic]);
		if (!userId || !isSupabaseConfigured) return;
		try {
			const mapped = mapChatRow(await insertUserChatMessage({
				user_id: userId,
				role,
				content
			}));
			setChatMessages((prev) => prev.map((m) => m.id === optimistic.id ? mapped : m));
		} catch (err) {
			setDataError(err instanceof Error ? `Message could not be saved: ${err.message}` : "Message save failed.");
		}
	};
	const handleClearChatHistory = async () => {
		setChatMessages([]);
		if (!userId || !isSupabaseConfigured) return;
		try {
			await deleteUserChatMessages(userId);
		} catch (err) {
			setDataError(err instanceof Error ? err.message : "Could not clear chat history.");
		}
	};
	const navItems = user ? [
		"Home",
		"Jyotish Report",
		"AI Astrologer",
		"Saved History",
		"How It Works"
	] : [
		"Home",
		"Jyotish Report",
		"AI Astrologer",
		"How It Works"
	];
	const navigate = (label) => {
		setMenu(false);
		setActive(label);
		if (label === "AI Astrologer") {
			openJyotishi();
			return;
		}
		scrollToSection(label === "Home" ? "home" : label === "Jyotish Report" ? "jyotish-report" : label === "Saved History" ? "saved-history" : "how-it-works");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "site-nav",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container flex h-full items-center justify-between gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "nav",
						className: "h-auto p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#home",
							"aria-label": "Kundli AI home",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden items-center gap-1 lg:flex",
						"aria-label": "Main navigation",
						children: navItems.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "nav",
							className: "relative",
							"data-active": active === label,
							onClick: () => navigate(label),
							children: label
						}, label))
					}),
					user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden items-center gap-3 lg:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "user-chip",
							title: user.email,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "user-avatar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "user-name",
								children: user.name.split(" ")[0]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "celestial",
							className: "text-xs",
							onClick: () => void handleLogout(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Log Out"]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden items-center gap-2 lg:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "nav",
							className: "text-xs",
							onClick: () => {
								pendingJyotishiRef.current = false;
								openAuth("login");
							},
							children: "Log In"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "celestial",
							className: "text-xs",
							onClick: () => {
								pendingJyotishiRef.current = false;
								openAuth("signup");
							},
							children: ["Sign Up ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "lg:hidden",
						"aria-label": menu ? "Close menu" : "Open menu",
						"aria-expanded": menu,
						onClick: () => setMenu(!menu),
						children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
					})
				]
			}), menu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mobile-nav",
				"aria-label": "Mobile navigation",
				children: [navItems.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "nav",
					className: "justify-start",
					onClick: () => navigate(label),
					children: label
				}, label)), user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mobile-auth",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "user-chip",
						title: user.email,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "user-avatar",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "user-name",
							children: user.name
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "celestial",
						className: "mt-2 w-full",
						onClick: () => void handleLogout(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Log Out"]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mobile-auth",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "cosmic",
						className: "w-full",
						onClick: () => {
							pendingJyotishiRef.current = false;
							openAuth("signup");
							setMenu(false);
						},
						children: ["Create account ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "nav",
						className: "w-full justify-start",
						onClick: () => {
							pendingJyotishiRef.current = false;
							openAuth("login");
							setMenu(false);
						},
						children: "Log in"
					})]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "home",
				className: "hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "hero-art",
						src: cosmic_background_default,
						alt: "Purple star-filled cosmos",
						width: 1920,
						height: 1088,
						fetchPriority: "high"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VedicWheel, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "site-container",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {}), " Ancient wisdom. New possibilities."]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
									"Discover Yourself",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Through the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-cosmic",
										children: "Stars"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"and ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-cosmic",
										children: "Vedic Wisdom."
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hero-description",
									children: "Explore your Janma Rashi, Nakshatra, and Vimshottari Dasha through a detailed Astrology Jyotish Report and consult Jyotishi, your animated Vedic AI Astrologer."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "cosmic",
										size: "hero",
										onClick: () => scrollToSection("jyotish-report"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
											"Generate My Report ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "celestial",
										size: "hero",
										onClick: openJyotishi,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), "Meet Your AI Astrologer"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "hero-caption",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), "Authentic Vedic Jyotish. Private Supabase accounts. Your journey, at your pace."]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "orbit-caption",
						children: "Drag the 3D Rashi Chakra"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container trust-strip",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {}), "Rooted in Vedic Jyotish"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, {}), "Janma Rashi & Nakshatra"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}), "Private account history"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), "Guidance without fear"] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "account",
				className: "account-section account-section-top",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "site-container",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "account-bar",
						children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {}), " Your Personal Dashboard"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Welcome back, ",
									user.name.split(" ")[0],
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									reports.length,
									" saved report",
									reports.length === 1 ? "" : "s",
									" ·",
									" ",
									chatMessages.length,
									" saved message",
									chatMessages.length === 1 ? "" : "s"
								] }),
								dataError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "form-error mt-2",
									role: "alert",
									children: dataError
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "account-actions account-actions-inline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "cosmic",
									onClick: () => scrollToSection("jyotish-report"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Generate My Report"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "celestial",
									onClick: openJyotishi,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Consult Jyotishi"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "nav",
									onClick: () => scrollToSection("saved-history"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}), " Saved History"]
								})
							]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {}), " Your Next Chapter"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Sign in to save your Jyotish journey." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Create an account or log in to auto-save your Astrology Jyotish Reports and consult Jyotishi with your chart history synced securely." }),
								inlineNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "auth-notice mt-3 max-w-xl",
									role: "status",
									children: inlineNotice
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "account-actions account-actions-inline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "cosmic",
								size: "hero",
								onClick: () => {
									pendingJyotishiRef.current = false;
									openAuth("signup");
								},
								children: ["Sign up with email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "celestial",
								size: "hero",
								onClick: () => {
									pendingJyotishiRef.current = false;
									openAuth("login");
								},
								children: ["Log in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})]
						})] })
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishReportSection, {
				isLoggedIn: Boolean(user),
				savedBirthDetails: user ? savedBirthDetails : null,
				activeReport,
				onReportGenerated: handleReportGenerated,
				onDiscussWithJyotishi: openJyotishi,
				onClearActiveReport: () => setActiveReport(null),
				onPromptLogin: () => {
					pendingJyotishiRef.current = false;
					openAuth("signup");
				}
			}, `report-${userId ?? "guest"}`),
			user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedHistorySection, {
				userName: user.name,
				reports,
				chatMessages,
				activeReportId: activeReport?.id ?? null,
				loading: dataLoading,
				onOpenReport: handleOpenSavedReport,
				onDeleteReport: (id) => void handleDeleteReport(id),
				onOpenChat: openJyotishi,
				onClearChatHistory: () => void handleClearChatHistory()
			}, `history-${userId ?? "guest"}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "free-tools",
				className: "section site-container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "A little curiosity. A deeper connection."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Two paths to Vedic self-discovery." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Start with your Jyotish blueprint. Continue your conversation with Jyotishi." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tools-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "tool-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "tool-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "free-badge",
									children: "✦ VEDIC REPORT"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Astrology Jyotish Report" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Receive an authentic Vedic reading grounded in your birth date, approximate time, and place of birth — auto-saved to your private account when logged in." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: [
								"Janma Rashi, Lagna, Nakshatra & Pada, Tithi / Paksha",
								"Graha Sthiti & Current Vimshottari Dasha overview",
								"Career, Health, Relationships & Vedic Upaya"
							].map((text) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), text] }, text)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "cosmic",
								size: "hero",
								onClick: () => scrollToSection("jyotish-report"),
								children: ["Generate My Report ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "tool-card cyan-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, { size: "sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "jyotishi-card-badge",
										children: "Jyotishi • Vedic AI Astrologer"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "free-badge",
									children: "✦ GEMINI AI CHAT"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Meet Your AI Astrologer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Consult Jyotishi, your warm Vedic AI Astrologer who remembers your saved birth details and Jyotish reports across every conversation." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: [
								"Remembers your Rashi, Nakshatra & Dasha automatically",
								"Private chat history stored per Supabase user account",
								"Career, relationships, health & thoughtful Upaya"
							].map((text) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), text] }, text)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "celestial",
								size: "hero",
								onClick: openJyotishi,
								children: ["Meet Your AI Astrologer ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section band",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "Not just predictions. Perspective."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cosmic wisdom. Human at heart." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made for your curiosity, with clarity and care at every step." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "benefits",
						children: [
							{
								icon: FingerprintPattern,
								title: "Authentic Jyotish blueprint",
								text: "Grounded in Janma Rashi, Lagna, Nakshatra, and Vimshottari Dasha traditions."
							},
							{
								icon: Compass,
								title: "Wisdom, made simple",
								text: "Classical Sanskrit concepts explained in language that feels clear and familiar."
							},
							{
								icon: MessageCircle,
								title: "Space for your questions",
								text: "Consult Jyotishi anytime with your saved Vedic chart already in context."
							},
							{
								icon: Earth,
								title: "Wherever life takes you",
								text: "A calm, responsive experience on your phone, tablet, or computer."
							}
						].map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "benefit-icon",
								strokeWidth: 1.4
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
						] }, title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "how-it-works",
				className: "section site-container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Your journey, simplified"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A little about you. A world to explore." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Three simple steps towards a fresh Vedic perspective." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "steps",
					children: [
						[
							"01",
							"Share your birth details",
							"Enter your name, date of birth, approximate birth time (or mark unknown), and birthplace."
						],
						[
							"02",
							"Generate your Jyotish report",
							"Explore your Janma Rashi, Lagna, Nakshatra, Vimshottari Dasha, life themes, and Upaya."
						],
						[
							"03",
							"Consult Jyotishi anytime",
							"Log in to keep your reports and chat history saved privately in your account."
						]
					].map(([number, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "step",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "step-number",
							children: number
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })] })]
					}, number))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section band",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container preview-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "preview-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "eyebrow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {}), " A glimpse of your journey"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
								"Classical wisdom.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-cosmic",
									children: "Meaningful clarity."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A Vedic chart opens a door for reflection. A conversation with Jyotishi brings ancient principles into everyday life." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "celestial",
								onClick: () => scrollToSection("jyotish-report"),
								children: ["Generate your own report ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "preview-panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "preview-tabs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "nav",
									"aria-pressed": preview === "report",
									onClick: () => setPreview("report"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "Jyotish report"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "nav",
									"aria-pressed": preview === "chat",
									onClick: () => setPreview("chat"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), "Jyotishi chat"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sample-label",
								children: "Illustrative example · Authentic Vedic Jyotish"
							}),
							preview === "report" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vedic-preview-grid",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "vedic-preview-stat",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-label",
													children: "Janma Rashi"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Vrishabha" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-sub",
													children: "Moon Sign · Earth Element"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "vedic-preview-stat",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-label",
													children: "Nakshatra"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Rohini · Pada 2" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-sub",
													children: "Birth Star · Chandra Ruled"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "vedic-preview-stat vedic-preview-stat-wide",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-label",
													children: "Vimshottari Dasha"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guru Mahadasha · Shani Antardasha" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "vedic-stat-sub",
													children: "Traditional cycle of steady learning, responsibility, and inner growth"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Grounded Grace & Steady Purpose" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "In Vedic Jyotish, Vrishabha Rashi paired with Rohini Nakshatra reflects patience, creativity, and emotional steadiness. A Guru–Shani Dasha invites thoughtful planning alongside grounded daily Upaya." })
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sample-question",
								children: "How should I focus my energy during Guru Mahadasha?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sample-answer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiAvatar, {
									size: "sm",
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Namaste. During Guru Mahadasha alongside Rohini Nakshatra themes, steady study, ethical leadership, and nurturing relationships bring lasting balance. Would you like gentle daily Upaya aligned with your chart?" })]
							})] })
						]
					})]
				})
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "footer site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Ancient Vedic wisdom meets a new perspective.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"A thoughtful space to explore the universe within."
					] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Explore" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "nav",
								onClick: () => scrollToSection("jyotish-report"),
								children: "Generate My Report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "nav",
								onClick: openJyotishi,
								children: "Meet Jyotishi"
							}),
							user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "nav",
								onClick: () => scrollToSection("saved-history"),
								children: "Saved History"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "nav",
								onClick: () => navigate("How It Works"),
								children: "How It Works"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Kundli AI" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "footer-links",
						children: [
							["About", "about"],
							["Contact", "contact"],
							["Terms of Service", "terms"]
						].map(([label, action]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "nav",
							onClick: () => setEntry(action),
							children: label
						}, label))
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Kundli AI. Made for your journey." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vedic astrology is a traditional framework for reflection, not a scientifically established method of prediction. Your future is yours to shape." })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KundliEntry, {
			entry,
			onChange: setEntry
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthDialog, {
			open: authOpen,
			mode: authMode,
			onOpenChange: (open) => {
				setAuthOpen(open);
				if (!open && !user) setAuthNotice("");
			},
			onModeChange: setAuthMode,
			...authNotice ? { notice: authNotice } : {},
			onAuthSuccess: handleAuthSuccess
		}),
		user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JyotishiChatDialog, {
			open: chatOpen,
			onOpenChange: setChatOpen,
			userName: user.name,
			birthDetails: savedBirthDetails,
			reports,
			messages: chatMessages,
			onAppendMessage: handleAppendChatMessage,
			onClearHistory: handleClearChatHistory
		}, `chat-${userId ?? "guest"}`)
	] });
}
//#endregion
export { Index as component };
