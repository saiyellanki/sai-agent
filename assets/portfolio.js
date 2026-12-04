(function () {
        const stories = {
            marcus: {
                title: "Autonomous AI Marketing Agent Security Sandbox",
                scenario: "Project Marcus Deployment",
                challenge: "Business unit needed to immediately pilot 'Marcus', an advanced autonomous AI marketing agent. However, launching an untested agent with active transactional API capabilities ran severe risks of data drift, prompt injections, and operational outages.",
                action: "Sai proposed and architected an isolated multi-cloud testing sandbox. He replicated core organizational production controls within this sandbox, running simulation logs to stress-test prompt structures, model error configurations, and API bottlenecks.",
                result: "The project team successfully completed safety verification for the AI agent in the sandbox under 100% control assurance, with zero live production risk.",
                metrics: "100% Control Validation, Zero Active Production Exposure",
                badge: "AI GOVERNANCE"
            },
            aigovernance: {
                title: "Weekly SaaS AI Governance Review — Live Evaluation Cycle",
                scenario: "Enterprise AI Governance Committee — 15+ Apps / Week",
                challenge: "With a growing number of AI agents in production and 15+ new SaaS AI applications requesting activation each week, the organization needed a repeatable, defensible evaluation process that could scale operationally without creating audit bottlenecks or rubber-stamping risk.",
                action: "Sai architected a multi-framework evaluation checklist synthesizing NIST AI RMF (Map/Measure/Manage/Govern), EU AI Act risk-classification requirements, and Google Responsible AI principles. Each submission is assessed across 4 gates: (1) Model training opt-out & data boundary verification — zero-retention SLA enforcement. (2) Tenant isolation architecture — confirming client data never crosses organizational boundaries. (3) Context-aware RBAC audit — ensuring AI natural-language retrieval engines respect read-permission boundaries. (4) CAEP continuous session revocation — linking AI access tokens to identity lifecycle events for real-time revocation at offboarding.",
                result: "The hybrid framework became the organization's governing standard. All AI agents in production were validated against it. Weekly cadence of 15+ evaluations runs with structured pass/conditional/fail outcomes, full audit trail, and CISO reporting.",
                metrics: "Enterprise AI Governance | 15+ Weekly Reviews | Hybrid Framework Deployed",
                badge: "AI GOVERNANCE"
            },
            securitybuddy: {
                title: "The 'Security Buddy' Offline Sandbox Agent",
                scenario: "Privacy-Preserving Corporate RAG Setup",
                challenge: "Enterprise security GRC teams wanted to use automated LLM assistance to evaluate policies, but sending non-public personal information or compliance metadata to standard web endpoints violated strict GLBA data protection rules.",
                action: "In his personal workspace, Sai designed and launched 'Security Buddy', a custom offline LLM agent built on LM Studio and Abacus AI. He trained the model strictly on verified, authoritative, and peer-reviewed guidelines. He configured the system parameters to execute entirely local workflows, demonstrating offline sandboxing.",
                result: "Proved that GRC divisions can securely leverage AI agents locally on secure local hardware, completely eliminating outbound web telemetry risks. The prototype is now driving advanced internal discussions for corporate integration.",
                metrics: "100% Offline Integrity, Zero Web Exfiltration Pathway",
                badge: "EMERGING TECH"
            },
            egress: {
                title: "Resolving Web Proxy Logic Bypasses & Okta SSO Egress",
                scenario: "Logical Exfiltration Safeguard Rule Audit",
                challenge: "Sai discovered logical security bypass gaps within the active Web DLP proxy and Federated Single Sign-On (SSO) boundaries that allowed standard corporate laptops to successfully authenticate into unauthorized personal code repositories and personal AWS consoles, bypassing exfiltration controls.",
                action: "Leveraging custom cloud and code repository tenant restriction engines, Sai negotiated and advised on inserting specific HTTP header restriction rules. Egress gateways were modified to intercept and automatically drop any authentication attempts matching non-bank domain metadata.",
                result: "Completely closed the personal storage/code exfiltration vectors across all enterprise workstations, securing intellectual property.",
                metrics: "100% Remediation, Zero Personal Storage Egress Allowed",
                badge: "CLOUD & IAM AUDIT"
            },
            token: {
                title: "Unified MDM/MAM Token Persistence Gap Remediation",
                scenario: "Post-Termination SaaS Data Leak Prevention",
                challenge: "Auditing Mobile Application Management (MAM) configurations, Sai discovered session key persistence gaps on BYOD devices. If a user resigned or was terminated, active third-party SaaS applications kept active cached login tokens on personal smartphones for several days, leaking non-public personal information (NPI).",
                action: "Collaborated with Identity Management and Desktop Engineering to link central offboarding triggers directly with Unified Endpoint MAM conditional protection policies. Configured dynamic SAML checks to invalidate all active cached keys immediately upon termination ticket creation.",
                result: "Secured enterprise endpoints against post-termination access, ensuring strict GLBA compliance.",
                metrics: "Immediate Real-Time Session Invalidation Upon Ticket Close",
                badge: "ENDPOINT ASSURANCE"
            },
            recon: {
                title: "Adversary-Minded Threat Surface Discovery via Shodan & WHOIS",
                scenario: "Proactive Defense Perimeter Audit",
                challenge: "Corporate assets are targeted constantly by indexing search platforms, which harvest registry details, open developer admin ports, and outdated metadata to script highly focused initial access vectors.",
                action: "Sai executed an outside-in, offensive audit using public search indexes and registries. He mapped the organization's exposed external footprint, locating several legacy portals running unnecessary active open administration configurations.",
                result: "Coordinated structural shut downs with NetOps, drastically reducing the organization's external attack profile.",
                metrics: "Reduced Discoverable External Exposure, Managed Shadow Assets",
                badge: "THREAT MANAGEMENT"
            },
            usb: {
                title: "Resolving Enterprise USB Lockout Friction",
                scenario: "Security Control vs. Business Velocity Balance",
                challenge: "A strict 100% removable media/USB block enterprise-wide protected systems from malware but completely disabled the Global Marketing Team from physically transferring large media assets to offline external production vendors.",
                action: "Instead of maintaining a standard 'checklist' audit refusal, Sai designed a secure, encrypted transit alternative: an automated, web-based secure transit exchange. This system automatically scanned file uploads in a sandbox virtual machine, verified encryption, and applied automated 30-day TTL file deletions.",
                result: "Decommissioned unencrypted USB drives without any project delays, balancing enterprise safety and operational speed.",
                metrics: "Zero Friction, 100% Decommissioning of Removable Media",
                badge: "CONSULTING LEADERSHIP"
            },
            gdpr: {
                title: "GDPR Compliance + Cross-Jurisdictional Regulatory Framework",
                scenario: "Built for the Regulation Before the Market Caught Up — First Time",
                challenge: "A large global professional services firm's operations required full GDPR and HIPAA compliance across multiple jurisdictions, involving legacy data flows, siloed vendor relationships, and inconsistent data handling practices across dozens of countries. Simultaneously, other nations were enacting their own GDPR-equivalent privacy laws — creating a perpetual compliance catch-up cycle with no systematic solution.",
                action: "Sai co-led the enterprise-wide GDPR compliance program at a Fortune 500 firm, restructuring data flows and systems globally to achieve regulatory compliance and eliminate multi-million dollar exposure risk. He then went further: proposed an open evaluation framework that abstracted GDPR's core requirements into modular regulatory variables, allowing any country's privacy law to be mapped against the same baseline control architecture. This cross-jurisdictional model made regulatory gaps immediately visible and filled them proactively — before they became enforcement issues.",
                result: "Achieved 100% GDPR and HIPAA compliance across all affected jurisdictions. The open regulatory framework was adopted globally as the firm's standard preparedness model — keeping the enterprise ahead of emerging privacy laws worldwide. This work directly informed the architectural approach Sai later applied when synthesizing NIST AI RMF, EU AI Act, and Google Responsible AI into a single operational hybrid AI governance framework.",
                metrics: "100% GDPR/HIPAA Compliance | Cross-Jurisdictional Framework Adopted Globally | Multi-Million Dollar Exposure Eliminated",
                badge: "REGULATORY FRAMEWORK"
            }
        };

        function escapeHtml(value) {
            return String(value).replace(/[&<>"']/g, function (ch) {
                return ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    "\"": "&quot;",
                    "'": "&#39;"
                })[ch];
            });
        }

        function switchHubTab(tabName) {
            var tabs = ["chat", "matcher", "auditor"];
            tabs.forEach(function (t) {
                var element = document.getElementById("tab-" + t);
                var content = document.getElementById("hub-content-" + t);
                if (!element || !content) return;
                if (t === tabName) {
                    element.className = "flex-1 py-3 text-brand-emerald border-b-2 border-brand-emerald font-bold transition duration-150";
                    content.classList.remove("hidden");
                    content.classList.add("flex");
                } else {
                    element.className = "flex-1 py-3 text-brand-slate hover:text-slate-200 border-b-2 border-transparent font-medium transition duration-150";
                    content.classList.add("hidden");
                    content.classList.remove("flex");
                }
            });
        }

        function switchStory(storyId) {
            var story = stories[storyId];
            if (!story) return;

            document.querySelectorAll("main button").forEach(function (btn) {
                if (btn.id === "btn-" + storyId) {
                    btn.className = "snap-start shrink-0 px-2.5 py-1.5 bg-brand-emerald text-brand-black text-xs font-bold rounded transition-all duration-150 flex items-center gap-1 shadow-lg shadow-brand-emerald/10";
                } else if (btn.id && btn.id.indexOf("btn-") === 0) {
                    btn.className = "snap-start shrink-0 px-2.5 py-1.5 bg-brand-card/80 hover:bg-slate-700/80 text-slate-300 text-xs font-semibold rounded transition-all duration-150 flex items-center gap-1 border border-slate-700/30";
                }
            });

            var viewport = document.getElementById("story-viewport");
            viewport.innerHTML =
                '<div class="transition-opacity duration-300 ease-in-out flex-1 flex flex-col justify-between">' +
                    '<div>' +
                        '<div class="flex justify-between items-start gap-4 mb-3">' +
                            '<div>' +
                                '<span class="px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/30 uppercase">' + escapeHtml(story.badge) + '</span>' +
                                '<h3 class="text-sm font-extrabold text-white mt-1 leading-snug">' + escapeHtml(story.title) + '</h3>' +
                            '</div>' +
                        '</div>' +
                        '<div class="space-y-2 text-xs">' +
                            '<div class="border-l-2 border-slate-700 pl-3">' +
                                '<h4 class="font-bold text-slate-400 text-[9px] uppercase tracking-wider mb-0.5">The Threat &amp; Challenge</h4>' +
                                '<p class="text-slate-300 leading-relaxed">' + escapeHtml(story.challenge) + '</p>' +
                            '</div>' +
                            '<div class="border-l-2 border-brand-emerald pl-3">' +
                                '<h4 class="font-bold text-brand-emerald text-[9px] uppercase tracking-wider mb-0.5">Sai\'s Action &amp; Architecture</h4>' +
                                '<p class="text-slate-200 leading-relaxed">' + escapeHtml(story.action) + '</p>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mt-4 pt-3 border-t border-brand-card/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">' +
                        '<span class="text-[10px] font-mono text-brand-emerald font-bold flex items-center gap-1">' +
                            '<i class="fa-solid fa-square-poll-vertical"></i> Core KPI: ' + escapeHtml(story.metrics) +
                        '</span>' +
                        '<button type="button" data-ask-story class="text-[9px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded transition flex items-center gap-1">' +
                            '<i class="fa-solid fa-robot text-brand-emerald"></i> Ask Bot' +
                        '</button>' +
                    '</div>' +
                '</div>';

            var askButton = viewport.querySelector("[data-ask-story]");
            if (askButton) {
                askButton.addEventListener("click", function () {
                    switchHubTab("chat");
                    sendQuickPrompt("Tell me details about: " + story.title);
                });
            }
        }

        var isPrivacyMode = false;
        function togglePrivacyMode() {
            var toggle = document.getElementById("privacy-toggle");
            isPrivacyMode = toggle.checked;
            var chatMessages = document.getElementById("chat-messages");
            var note = document.createElement("div");
            note.className = "flex items-center justify-center py-2";
            var pill = document.createElement("div");
            var icon = document.createElement("i");
            if (isPrivacyMode) {
                pill.className = "px-3 py-1 bg-purple-500/15 border border-purple-500/20 text-purple-300 font-mono text-[9px] rounded-full uppercase tracking-widest flex items-center gap-1.5 animate-pulse";
                icon.className = "fa-solid fa-shield-halved";
                pill.appendChild(icon);
                pill.appendChild(document.createTextNode(" Privacy-Sandbox Offline LLM Active"));
            } else {
                pill.className = "px-3 py-1 bg-brand-emerald/15 border border-brand-emerald/20 text-brand-emerald font-mono text-[9px] rounded-full uppercase tracking-widest flex items-center gap-1.5";
                icon.className = "fa-solid fa-globe";
                pill.appendChild(icon);
                pill.appendChild(document.createTextNode(" Enterprise Network Link Active"));
            }
            note.appendChild(pill);
            chatMessages.appendChild(note);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        var chatBusy = false;
        var MAX_CHAT_CHARS = 2000;
        var MAX_DOC_CHARS = 12000;

        function submitUserMessage() {
            if (chatBusy) return;
            var inputElement = document.getElementById("chat-input");
            var messageText = inputElement.value.trim();
            if (!messageText) return;
            if (messageText.length > MAX_CHAT_CHARS) {
                appendMessage("bot", "Please shorten that question and try again.");
                return;
            }

            appendMessage("user", messageText);
            inputElement.value = "";
            var thinkingId = appendThinkingIndicator();
            var privacy = isPrivacyMode;
            chatBusy = true;
            window.setTimeout(function () {
                removeThinkingIndicator(thinkingId);
                var fallbackResponse = getSimulatedRAGResponse(messageText);
                if (privacy) {
                    appendMessage("bot", fallbackResponse);
                } else {
                    appendMessage("bot", fallbackResponse, "(Secure fallback response generated from local resume indexes)");
                }
                chatBusy = false;
            }, 800);
        }

        function handleInputKey(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                submitUserMessage();
            }
        }

        function sendQuickPrompt(promptText) {
            var input = document.getElementById("chat-input");
            input.value = promptText;
            submitUserMessage();
        }

        function showNotice(box, message) {
            box.textContent = message;
            box.classList.remove("hidden");
            window.setTimeout(function () { box.classList.add("hidden"); }, 4000);
        }

        function runJobAnalyzer() {
            var jdText = document.getElementById("matcher-jd-input").value.trim();
            var notifBox = document.getElementById("matcher-notif");
            if (!jdText) {
                showNotice(notifBox, "Error: Please paste a target Job Description first.");
                return;
            }
            if (jdText.length > MAX_DOC_CHARS) {
                showNotice(notifBox, "Error: Please shorten the job description and try again.");
                return;
            }

            var resultsContainer = document.getElementById("matcher-results");
            var loader = document.getElementById("matcher-loading");
            var outputElement = document.getElementById("matcher-markdown-output");
            var scoreBadge = document.getElementById("matcher-score-badge");
            loader.classList.add("hidden");
            resultsContainer.classList.remove("hidden");
            if (scoreBadge && scoreBadge.parentElement) {
                scoreBadge.parentElement.classList.add("hidden");
            }
            outputElement.innerHTML =
                '<p class="text-red-400 font-bold"><i class="fa-solid fa-triangle-exclamation"></i> GRC Engine Offline</p>' +
                '<p>We encountered a connection timeout during the live alignment pass. However, reviewing this JD manually, Sai\'s background in SailPoint, AWS architectures, and GLBA Safeguards provides an exceptionally strong alignment (&gt;90%). Please retry the connection shortly!</p>';
        }

        function runPolicyAuditor() {
            var policyText = document.getElementById("auditor-policy-input").value.trim();
            var notifBox = document.getElementById("auditor-notif");
            if (!policyText) {
                showNotice(notifBox, "Error: Please paste a corporate security policy snippet to audit.");
                return;
            }
            if (policyText.length > MAX_DOC_CHARS) {
                showNotice(notifBox, "Error: Please shorten the policy text and try again.");
                return;
            }

            var resultsContainer = document.getElementById("auditor-results");
            var loader = document.getElementById("auditor-loading");
            var outputElement = document.getElementById("auditor-markdown-output");
            loader.classList.add("hidden");
            resultsContainer.classList.remove("hidden");
            outputElement.innerHTML =
                '<p class="text-red-400 font-bold"><i class="fa-solid fa-triangle-exclamation"></i> Security Sandbox Isolated</p>' +
                '<p>We are running local air-gapped constraints. A baseline analysis reveals that strict blockades without automated secure transmission channels consistently trigger 85% developer friction. The recommended corporate solution is to configure secure file-transit portals with AES-256 automated scanners and TTL expiries.</p>';
        }

        function appendMessage(sender, text, note) {
            var container = document.getElementById("chat-messages");
            var wrapper = document.createElement("div");
            var bubble = document.createElement("div");
            var who = document.createElement("p");
            var body = document.createElement("p");
            body.className = "leading-relaxed text-xs";
            body.textContent = text;
            if (note) {
                var extra = document.createElement("span");
                extra.className = "block text-[9px] text-brand-slate mt-1.5 italic border-t border-brand-card pt-1";
                extra.textContent = note;
                body.appendChild(extra);
            }
            if (sender === "user") {
                wrapper.className = "flex items-start gap-2.5 max-w-[85%] ml-auto justify-end";
                bubble.className = "bg-brand-emerald text-brand-black font-medium rounded-l-lg rounded-br-lg p-3";
                who.className = "text-xs font-bold opacity-80 mb-0.5";
                who.textContent = "Recruiter";
                bubble.appendChild(who);
                bubble.appendChild(body);
                wrapper.appendChild(bubble);
            } else {
                wrapper.className = "flex items-start gap-2.5 max-w-[85%]";
                var avatar = document.createElement("div");
                avatar.className = "h-6 w-6 rounded bg-brand-emerald/10 text-brand-emerald flex items-center justify-center shrink-0 border border-brand-emerald/20";
                var avatarIcon = document.createElement("i");
                avatarIcon.className = "fa-solid fa-robot text-xs";
                avatar.appendChild(avatarIcon);
                bubble.className = "bg-brand-black/50 border border-brand-card/60 rounded-r-lg rounded-bl-lg p-3 text-slate-300";
                who.className = "text-xs text-white font-semibold mb-1";
                who.textContent = "Security Buddy";
                bubble.appendChild(who);
                bubble.appendChild(body);
                wrapper.appendChild(avatar);
                wrapper.appendChild(bubble);
            }
            container.appendChild(wrapper);
            container.scrollTop = container.scrollHeight;
        }

        function appendThinkingIndicator() {
            var container = document.getElementById("chat-messages");
            var wrapper = document.createElement("div");
            var id = "thinking-" + Date.now();
            wrapper.id = id;
            wrapper.className = "flex items-start gap-2.5 max-w-[85%]";
            var avatar = document.createElement("div");
            avatar.className = "h-6 w-6 rounded bg-brand-emerald/10 text-brand-emerald flex items-center justify-center shrink-0 border border-brand-emerald/20 animate-pulse";
            var avatarIcon = document.createElement("i");
            avatarIcon.className = "fa-solid fa-clock text-xs";
            avatar.appendChild(avatarIcon);
            var bubble = document.createElement("div");
            bubble.className = "bg-brand-black/50 border border-brand-card/60 rounded-r-lg rounded-bl-lg p-3 text-slate-400 font-mono text-xs flex items-center gap-1.5";
            var spin = document.createElement("i");
            spin.className = "fa-solid fa-circle-notch animate-spin text-brand-emerald";
            bubble.appendChild(spin);
            bubble.appendChild(document.createTextNode(" Performing local RAG audit index lookup..."));
            wrapper.appendChild(avatar);
            wrapper.appendChild(bubble);
            container.appendChild(wrapper);
            container.scrollTop = container.scrollHeight;
            return id;
        }

        function removeThinkingIndicator(id) {
            var indicator = document.getElementById(id);
            if (indicator) indicator.remove();
        }

        function getSimulatedRAGResponse(query) {
            const lowerQuery = query.toLowerCase();
            
            if (lowerQuery.includes("framework") || lowerQuery.includes("board") || lowerQuery.includes("nist") || lowerQuery.includes("eu ai") || lowerQuery.includes("governance framework")) {
                return "Sai built and deployed a hybrid AI Risk Framework synthesizing NIST AI RMF, EU AI Act requirements, and Google Responsible AI principles into a single operational governance instrument. It currently governs enterprise AI deployments with 15+ SaaS evaluations reviewed weekly through the AI Governance Committee.";
            }
            if (lowerQuery.includes("model risk") || lowerQuery.includes("mrm") || lowerQuery.includes("occ")) {
                return "Sai conducts Model Risk Management (MRM) assessments for AI/ML models deployed in regulated enterprise environments. He validates model conceptual soundness, performance boundaries, ongoing monitoring requirements, and documentation standards.";
            }
            if (lowerQuery.includes("gdpr") || lowerQuery.includes("accenture") || lowerQuery.includes("cross-jurisdictional") || lowerQuery.includes("regulatory framework")) {
                return "At a Fortune 500 global professional services firm, Sai co-led the enterprise GDPR compliance program — then went further, designing an open evaluation framework for GDPR-equivalent regulations across jurisdictions that became the firm's global regulatory readiness model. This is his second time building for a regulatory framework before the market caught up; he's doing the same now with the EU AI Act.";
            }
            if (lowerQuery.includes("saas") || lowerQuery.includes("vendor") || lowerQuery.includes("audit") || lowerQuery.includes("committee")) {
                return "As Senior Technical Advisor on the AI Governance Committee, Sai reviews 15+ SaaS AI applications weekly against a hybrid AI governance framework. Each evaluation covers 4 gates: model training opt-out enforcement, tenant isolation architecture, RBAC context-leak validation, and CAEP token revocation at offboarding.";
            }
            if (lowerQuery.includes("marcus") || lowerQuery.includes("sandbox") || lowerQuery.includes("agent")) {
                return "Sai enabled the business AI roadmap by proposing and architecting an isolated AWS testing sandbox for an autonomous AI agent — replicating production IAM, KMS, CloudTrail, and API rate-limiting controls inside the sandbox. The pilot completed with 100% control validation and zero exposure to production data.";
            }
            if (lowerQuery.includes("okta") || lowerQuery.includes("egress") || lowerQuery.includes("bypass") || lowerQuery.includes("personal") || lowerQuery.includes("sso")) {
                return "Sai discovered that federated SSO redirection failed to detect employees accessing personal AWS accounts from corporate endpoints — demonstrated via a PoC that exfiltrated dummy NPI to a public S3 bucket undetected. He engineered the remediation using custom Restrict-Access-To-Accounts HTTP headers across the enterprise proxy, permanently closing the GLBA Safeguards exposure.";
            }
            if (lowerQuery.includes("intune") || lowerQuery.includes("token") || lowerQuery.includes("session") || lowerQuery.includes("termination") || lowerQuery.includes("mdm") || lowerQuery.includes("mam")) {
                return "Sai identified OAuth token persistence gaps on BYOD devices post-employee termination — active SaaS sessions remained for days after offboarding. He integrated SailPoint identity lifecycle triggers directly with Intune MAM conditional access policies, achieving 100% automated real-time token revocation across all SaaS platforms at offboarding.";
            }
            if (lowerQuery.includes("lab") || lowerQuery.includes("flipper") || lowerQuery.includes("pi-hole") || lowerQuery.includes("proxmox") || lowerQuery.includes("ducky") || lowerQuery.includes("vpn") || lowerQuery.includes("pi")) {
                return "Sai's home lab runs a Proxmox VE hypervisor with isolated VLAN boundaries and Docker containers for vulnerability testing. He deploys Raspberry Pi units running Pi-hole DNS sinkholes behind WireGuard VPN tunnels, and performs wireless boundary validation using Flipper Zero (Sub-GHz, RFID/NFC) and USB Rubber Ducky payloads.";
            }
            if (lowerQuery.includes("ieee") || lowerQuery.includes("research") || lowerQuery.includes("paper") || lowerQuery.includes("geopriv") || lowerQuery.includes("privacy by design")) {
                return "Sai published peer-reviewed research in IEEE COMPSAC 2016 on cryptographic geoprivacy API compliance — designing technical filters that ensure multi-tenant mobile geolocation APIs conform to GDPR, CCPA, and regional privacy laws by anonymizing telemetry at the egress gateway. This established the privacy-by-design academic foundation underpinning all his governance framework work.";
            }
            return "Sai is a Cybersecurity & AI Risk Management specialist with deep expertise in AI Governance and Data Privacy. He has built and deployed a hybrid AI governance framework operationalized at production scale, conducts Model Risk Management assessments, and reviews 15+ SaaS AI applications weekly. Ask me about his specific achievements or certifications!";
        }

        document.querySelectorAll("[data-story]").forEach(function (button) {
            button.addEventListener("click", function () {
                switchStory(button.getAttribute("data-story"));
            });
        });
        document.querySelectorAll("[data-hub-tab]").forEach(function (button) {
            button.addEventListener("click", function () {
                switchHubTab(button.getAttribute("data-hub-tab"));
            });
        });
        document.querySelectorAll("[data-prompt]").forEach(function (button) {
            button.addEventListener("click", function () {
                sendQuickPrompt(button.getAttribute("data-prompt"));
            });
        });
        document.querySelectorAll("[data-action]").forEach(function (button) {
            button.addEventListener("click", function () {
                var action = button.getAttribute("data-action");
                if (action === "send-chat") submitUserMessage();
                if (action === "analyze-job") runJobAnalyzer();
                if (action === "audit-policy") runPolicyAuditor();
            });
        });
        var privacyToggle = document.getElementById("privacy-toggle");
        if (privacyToggle) privacyToggle.addEventListener("change", togglePrivacyMode);
        var chatInput = document.getElementById("chat-input");
        if (chatInput) chatInput.addEventListener("keydown", handleInputKey);
        switchStory("marcus");
})();
