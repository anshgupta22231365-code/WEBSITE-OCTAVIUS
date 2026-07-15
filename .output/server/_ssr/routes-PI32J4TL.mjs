import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-PI32J4TL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var hero_neural_default = "/assets/hero-neural-CLJio0u6.jpg";
var links = [
	{
		label: "Services",
		href: "#services"
	},
	{
		label: "Agents",
		href: "#agents"
	},
	{
		label: "Portfolio",
		href: "#portfolio"
	},
	{
		label: "Process",
		href: "#process"
	},
	{
		label: "Pricing",
		href: "#pricing"
	}
];
function Nav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: `sticky top-0 z-50 border-b transition-colors ${scrolled ? "border-white/5 bg-obsidian/80 backdrop-blur-md" : "border-transparent bg-transparent"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-20 max-w-7xl items-center justify-between px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-8 rounded-lg bg-gradient-to-br from-electric to-amethyst shadow-[0_0_18px_rgba(56,189,248,0.35)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xl font-medium uppercase tracking-tight text-white",
						children: "Octavius"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden items-center gap-8 md:flex",
					children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						className: "text-sm font-medium text-slate-400 transition-colors hover:text-electric",
						children: l.label
					}, l.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#contact",
						className: "hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-electric md:inline-flex",
						children: "Book Audit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						"aria-label": "Toggle menu",
						"aria-expanded": open,
						onClick: () => setOpen((v) => !v),
						className: "grid size-10 place-items-center rounded-lg border border-white/10 text-white md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Menu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							width: "18",
							height: "18",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16M4 12h16M4 17h16" })
						})]
					})]
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/5 bg-obsidian/95 backdrop-blur-md md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4",
				children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: l.href,
					onClick: () => setOpen(false),
					className: "rounded-lg px-3 py-3 text-sm font-medium text-slate-300 hover:bg-white/5",
					children: l.label
				}, l.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#contact",
					onClick: () => setOpen(false),
					className: "mt-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-obsidian",
					children: "Book Audit"
				})]
			})
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-white/5 px-6 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-6 rounded bg-gradient-to-br from-electric to-amethyst" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold uppercase tracking-wider text-white",
						children: "Octavius AI"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-center gap-8 text-xs font-medium text-slate-500",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#",
							className: "transition-colors hover:text-white",
							children: "Privacy Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#",
							className: "transition-colors hover:text-white",
							children: "Terms of Service"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#",
							className: "transition-colors hover:text-white",
							children: "Twitter"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#",
							className: "transition-colors hover:text-white",
							children: "LinkedIn"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-slate-600",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Octavius Systems Inc."
					]
				})
			]
		})
	});
}
function ContactForm() {
	const [state, setState] = (0, import_react.useState)("idle");
	const onSubmit = (e) => {
		e.preventDefault();
		setState("sending");
		setTimeout(() => setState("sent"), 700);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium uppercase tracking-widest text-slate-400",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						type: "text",
						className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60",
						placeholder: "Marcus Aurelius"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium uppercase tracking-widest text-slate-400",
						children: "Email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						type: "email",
						className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60",
						placeholder: "marcus@empire.com"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium uppercase tracking-widest text-slate-400",
					children: "Company"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					className: "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60",
					placeholder: "Your organization"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium uppercase tracking-widest text-slate-400",
					children: "What do you want to automate?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					required: true,
					rows: 4,
					className: "resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-electric/60",
					placeholder: "Tell us about your workflows, scale, and goals."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				disabled: state !== "idle",
				type: "submit",
				className: "mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-electric disabled:opacity-70",
				children: [
					state === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Request an audit ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						children: "→"
					})] }),
					state === "sending" && "Sending…",
					state === "sent" && "Received — we'll be in touch"
				]
			})
		]
	});
}
var services = [
	{
		tag: "C",
		accent: "electric",
		title: "Strategic Consultancy",
		body: "Pragmatic AI roadmaps for teams shipping their first agentic feature. We help you pick the right models, guardrails, and integrations."
	},
	{
		tag: "A",
		accent: "amethyst",
		title: "Autonomous Agents",
		body: "Custom-built agents for research, support, and operations — designed around your workflows, not a template."
	},
	{
		tag: "W",
		accent: "white",
		title: "Workflow Automation",
		body: "End-to-end automation that bridges the SaaS tools and databases your team already relies on."
	},
	{
		tag: "P",
		accent: "electric",
		title: "Premium Web & Product",
		body: "Modern, fast, SEO-ready product surfaces built with Next.js and TypeScript to showcase your AI."
	},
	{
		tag: "M",
		accent: "amethyst",
		title: "Custom Model Tuning",
		body: "Fine-tuning open-weight models on your domain data so your agents speak your team's language."
	},
	{
		tag: "O",
		accent: "white",
		title: "Ops & Observability",
		body: "Evaluations, logging, and guardrails so the agents we ship together stay reliable in production."
	}
];
var agents = [
	{
		name: "Atlas",
		role: "Research & Synthesis",
		description: "A concept agent that turns long documents into cited, decision-ready briefs."
	},
	{
		name: "Praetor",
		role: "Sales Operations",
		description: "A prototype agent that qualifies inbound leads and drafts personalized outreach."
	},
	{
		name: "Vesta",
		role: "Support Concierge",
		description: "An in-development agent that handles tier-1 support in your brand voice."
	},
	{
		name: "Forge",
		role: "Engineering Copilot",
		description: "An experimental agent for triaging issues and scaffolding features against your repo."
	}
];
var process = [
	{
		step: "01",
		title: "Discovery",
		body: "A short, fixed-scope week to map your workflows, systems, and what a first win looks like."
	},
	{
		step: "02",
		title: "Blueprint",
		body: "A concrete proposal covering agents, models, integrations, and guardrails."
	},
	{
		step: "03",
		title: "Build",
		body: "Iterative development with weekly demos — no six-month black boxes."
	},
	{
		step: "04",
		title: "Scale",
		body: "Handover, observability, and continuous tuning as your operation grows."
	}
];
var pricing = [
	{
		name: "Advisory",
		price: "$4k",
		cadence: "/ month",
		description: "Fractional AI leadership for teams shaping their first agentic strategy.",
		features: [
			"Weekly strategy sessions",
			"Architecture & vendor reviews",
			"Prompt & model audits",
			"Async Slack channel"
		],
		highlighted: false
	},
	{
		name: "Pilot Build",
		price: "$18k",
		cadence: "/ pilot",
		description: "A focused 4–6 week engagement to ship your first production-ready agent.",
		features: [
			"Discovery + blueprint week",
			"One production agent, end-to-end",
			"Integrations with your stack",
			"30-day post-launch support"
		],
		highlighted: true
	},
	{
		name: "Partnership",
		price: "Custom",
		cadence: "",
		description: "For founding partners who want a long-term relationship as we grow together.",
		features: [
			"Multi-agent roadmap",
			"Dedicated build capacity",
			"Founder-level access",
			"Preferential pricing lock"
		],
		highlighted: false
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		className: "min-h-screen bg-obsidian text-slate-200 selection:bg-electric/30",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden px-6 pt-24 pb-20 md:pt-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-radial pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8 inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-medium text-electric",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative flex h-2 w-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-electric" })]
							}), "Now accepting founding partners"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mb-8 text-balance font-serif text-5xl leading-[1.05] text-white md:text-7xl lg:text-8xl",
							children: [
								"Architecting the",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-light italic text-slate-400",
									children: "Autonomous"
								}),
								" ",
								"Future"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mb-12 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 md:text-lg",
							children: "Octavius AI is a newly founded consultancy building autonomous agents and AI-powered workflows. We're taking on a small number of founding partners this quarter — at founder-friendly rates, with direct access to the people building your systems."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-20 flex flex-wrap justify-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: "rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:bg-electric",
								children: "Become a founding partner"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#agents",
								className: "rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5",
								children: "See what we're building"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-5xl overflow-hidden rounded-2xl outline outline-1 outline-white/10 shadow-2xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: hero_neural_default,
								alt: "Neural network pathways visualization",
								width: 1600,
								height: 800,
								className: "aspect-[21/9] w-full object-cover"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "services",
				className: "border-t border-white/5 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
									children: "What we do"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-serif text-4xl text-white md:text-5xl",
									children: "A small studio. The full AI stack."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-slate-400",
									children: "We're a lean team focused on shipping real, working agents — not slide decks. Here's where we can help today."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#contact",
							className: "group flex items-center gap-2 text-sm font-medium text-electric transition-all hover:gap-3",
							children: ["Start a conversation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg",
								children: "→"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
						children: services.map((s) => {
							const ring = s.accent === "electric" ? "hover:border-electric/30" : s.accent === "amethyst" ? "hover:border-amethyst/30" : "hover:border-white/20";
							const tagBg = s.accent === "electric" ? "bg-electric/10 text-electric" : s.accent === "amethyst" ? "bg-amethyst/10 text-amethyst" : "bg-white/10 text-white";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `group rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all ${ring}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mb-6 grid size-12 place-items-center rounded-xl font-bold transition-transform group-hover:scale-110 ${tagBg}`,
										children: s.tag
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mb-3 text-xl font-medium text-white",
										children: s.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm leading-relaxed text-slate-400",
										children: s.body
									})
								]
							}, s.title);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "agents",
				className: "border-t border-white/5 bg-slate-900/40 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-16 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
								children: "In the lab"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-serif text-4xl text-white md:text-5xl",
								children: "The agents we're prototyping."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-slate-400",
								children: "These are the reference designs we're currently building — think of them as starting points we tailor for each founding partner."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: agents.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group flex items-start gap-6 rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-electric/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-14 rounded-2xl bg-gradient-to-br from-electric to-amethyst shadow-[0_0_24px_rgba(56,189,248,0.35)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-0 grid place-items-center font-serif text-lg text-white",
									children: a.name[0]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif text-2xl text-white",
										children: a.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs uppercase tracking-widest text-electric",
										children: a.role
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-slate-400",
									children: a.description
								})]
							})]
						}, a.name))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "portfolio",
				className: "border-t border-white/5 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-4xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
							children: "A note from the founder"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "font-serif text-3xl leading-tight text-white md:text-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-slate-400",
									children: "“"
								}),
								"Octavius exists because most AI work today ends in a demo. We started this studio to actually ship — small, sharp engagements that put a working agent in front of real users. If that's the kind of partner you're looking for, we should talk.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-slate-400",
									children: "”"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-12 rounded-full bg-gradient-to-br from-electric to-amethyst" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold text-white",
								children: "The Octavius team"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-400",
								children: ["Founded ", (/* @__PURE__ */ new Date()).getFullYear()]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-16 grid gap-6 border-t border-white/5 pt-10 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-serif text-3xl text-white",
									children: "Day 1"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-xs uppercase tracking-widest text-slate-500",
									children: "Founding cohort open"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-serif text-3xl text-white",
									children: "3 slots"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-xs uppercase tracking-widest text-slate-500",
									children: "Pilot partners this quarter"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-serif text-3xl text-white",
									children: "4–6 wks"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-xs uppercase tracking-widest text-slate-500",
									children: "From kickoff to first agent"
								})] })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "process",
				className: "border-t border-white/5 bg-slate-900/40 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-16 max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
							children: "How we work"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-4xl text-white md:text-5xl",
							children: "A methodology, not a pitch."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 md:grid-cols-2 lg:grid-cols-4",
						children: process.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-white/5 bg-white/[0.02] p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-6 font-serif text-4xl text-gradient-electric",
									children: p.step
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-3 text-xl font-medium text-white",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-slate-400",
									children: p.body
								})
							]
						}, p.step))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "pricing",
				className: "border-t border-white/5 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-16 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
								children: "Founding partner rates"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-serif text-4xl text-white md:text-5xl",
								children: "Priced to start together."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-4 max-w-xl text-slate-400",
								children: "These are launch-year rates for our first cohort of partners. They'll go up as we grow — early partners keep their pricing."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 md:grid-cols-3",
						children: pricing.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative flex flex-col rounded-3xl border p-8 transition-all ${p.highlighted ? "border-electric/40 bg-electric/[0.04] shadow-[0_0_60px_rgba(56,189,248,0.08)]" : "border-white/5 bg-white/[0.02]"}`,
							children: [
								p.highlighted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-3 left-8 rounded-full bg-electric px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-obsidian",
									children: "Recommended start"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif text-2xl text-white",
										children: p.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-slate-400",
										children: p.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-8 flex items-baseline gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif text-5xl text-white",
										children: p.price
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-slate-500",
										children: p.cadence
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mb-8 flex-1 space-y-3",
									children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-3 text-sm text-slate-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											className: "mt-0.5 size-4 shrink-0 text-electric",
											viewBox: "0 0 20 20",
											fill: "currentColor",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fillRule: "evenodd",
												d: "M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z",
												clipRule: "evenodd"
											})
										}), f]
									}, f))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contact",
									className: `w-full rounded-full py-3 text-center text-sm font-semibold transition-colors ${p.highlighted ? "bg-white text-obsidian hover:bg-electric" : "border border-white/10 text-white hover:bg-white/5"}`,
									children: ["Start with ", p.name]
								})
							]
						}, p.name))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "contact",
				className: "border-t border-white/5 bg-slate-900/40 px-6 py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-16 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-electric",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-serif text-4xl text-white md:text-6xl",
							children: [
								"Let's build",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-slate-400",
									children: "something real."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-md text-slate-400",
							children: "We reply to every serious inquiry personally, usually within one business day. Tell us a little about what you want to automate."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 space-y-4 text-sm text-slate-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-widest text-slate-500",
								children: "Direct"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:hello@octavius.ai",
								className: "mt-1 block text-lg text-white hover:text-electric",
								children: "hello@octavius.ai"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-widest text-slate-500",
								children: "Working"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1",
								children: "Remote-first · Global"
							})] })]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3xl border border-white/5 bg-white/[0.02] p-8 md:p-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Home as component };
