-- ==============================================================================
-- Shakthi Sena — Seed Initial Courses, Quizzes, Badges & Communities (Flyway V2)
-- ==============================================================================

-- 1. Seed Communities
INSERT INTO communities (id, slug, name, mission_statement) VALUES
('c0000001-0000-0000-0000-000000000001', 'banking-upi-frauds', 'Banking & UPI Frauds', 'Detecting and preventing fake payment links, malicious refund bots, and unauthorized UPI debit traps.'),
('c0000001-0000-0000-0000-000000000002', 'student-safety', 'Student & Campus Cyber Defense', 'Empowering university students against scholarship phishing, exam fee scams, and fake internship offers.'),
('c0000001-0000-0000-0000-000000000003', 'senior-protection', 'Senior Citizen Digital Guard', 'Simple, high-patience safety guides for elders protecting against pension re-KYC and lottery calls.'),
('c0000001-0000-0000-0000-000000000004', 'enterprise-phishing', 'Workplace & Enterprise Phishing', 'Hands-on practice analyzing fake CEO requests, vendor spoofing, and rogue invoice attachments.'),
('c0000001-0000-0000-0000-000000000005', 'scam-watch-analysts', 'Scam Watch Threat Analysts', 'Collaborative threat verification, analyzing malicious APK signatures, and reporting active campaign numbers.');

-- 2. Seed Badges
INSERT INTO badges (id, code, name, icon_ref, description) VALUES
('b0000001-0000-0000-0000-000000000001', 'RECRUIT_GUARDIAN', 'First Line Defender', 'shield-check', 'Completed your first interactive cybersecurity scenario.'),
('b0000001-0000-0000-0000-000000000002', 'UPI_SHIELD', 'UPI Defender', 'credit-card', 'Mastered spotting fraudulent QR codes and fake collection requests.'),
('b0000001-0000-0000-0000-000000000003', 'APK_INSPECTOR', 'Malware Scout', 'device-phone', 'Correctly identified sideloaded APK hazards and permission traps.'),
('b0000001-0000-0000-0000-000000000004', 'STREAK_SENTINEL', '7-Day Sentinel', 'flame', 'Maintained a 7-day daily cyber defense readiness streak.');

-- 3. Seed Course 1: Electricity Bill APK Scam
INSERT INTO courses (id, slug, title, category, estimated_minutes, difficulty_level, scenario_narrative) VALUES
('a0000001-0000-0000-0000-000000000001', 'electricity-bill-apk', 'Urgent Disconnection: Electricity Bill APK Scam', 'Mobile Malware', 5, 'Beginner', 
'At 8:45 PM on a Sunday, you receive an urgent SMS: "Dear Consumer, your electricity power will be disconnected tonight at 10:30 PM because previous bill was not updated. Immediately contact Electricity Officer Sharma at 98210-XXXXX or download Mahavitaran_Update.apk from http://bit.ly/power-bill-fix to pay immediately."

You remember paying the bill on Google Pay last week, but the prospect of the power cutting off tonight makes your heart race.');

-- Course 1 Quiz Questions
INSERT INTO quiz_questions (id, course_id, question_text, order_index) VALUES
('q0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'What is the biggest technical red flag in this message?', 1),
('q0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000001', 'What is the safest immediate action to take?', 2);

-- Course 1 Quiz Options
INSERT INTO quiz_options (id, question_id, option_text, is_correct, explanation) VALUES
('o0000001-0000-0000-0000-000000000001', 'q0000001-0000-0000-0000-000000000001', 'The SMS was sent at night.', FALSE, 'While off-hours timing creates panic, legitimate automated alerts can arrive anytime. Look for structural and payload red flags.'),
('o0000001-0000-0000-0000-000000000002', 'q0000001-0000-0000-0000-000000000001', 'The request to download an .APK file from an unverified shortened link.', TRUE, 'Correct! Official electricity boards never distribute sideloaded .apk files over SMS. These APKs install remote access trojans (RATs) to intercept banking OTPs.'),
('o0000001-0000-0000-0000-000000000003', 'q0000001-0000-0000-0000-000000000001', 'The officer has a common surname.', FALSE, 'Scammers frequently use real-sounding names to fabricate institutional authority.'),
('o0000001-0000-0000-0000-000000000004', 'q0000001-0000-0000-0000-000000000002', 'Call the phone number in the SMS to ask if it is real.', FALSE, 'Never call the number in the suspicious message; you will be talking directly to the scammer who will impersonate the officer.'),
('o0000001-0000-0000-0000-000000000005', 'q0000001-0000-0000-0000-000000000002', 'Verify your status on the official electricity board website/app or check your original bank statement.', TRUE, 'Correct! Always verify independently through trusted, out-of-band channels without clicking the SMS link.');

-- 4. Seed Course 2: Courier Delivery & OTP Fraud
INSERT INTO courses (id, slug, title, category, estimated_minutes, difficulty_level, scenario_narrative) VALUES
('a0000001-0000-0000-0000-000000000002', 'courier-otp-fraud', 'Failed Delivery: The Rs 5 Reschedule Link', 'UPI Fraud', 4, 'Beginner',
'You receive a WhatsApp message from "India Post Express": "Your parcel #IN882109 could not be delivered due to incomplete house address. Update your address and pay Rs 5 re-delivery charge within 24 hours to avoid package return: https://indiapost-parcel-update.com/pay".

You actually are waiting for an online order you placed a few days ago.');

INSERT INTO quiz_questions (id, course_id, question_text, order_index) VALUES
('q0000002-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 'Why do scammers request a tiny amount like Rs 5 instead of asking for Rs 5,000?', 1),
('q0000002-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002', 'What domain inspection tells you this is fake?', 2);

INSERT INTO quiz_options (id, question_id, option_text, is_correct, explanation) VALUES
('o0000002-0000-0000-0000-000000000001', 'q0000002-0000-0000-0000-000000000002', 'Because courier companies legally cannot charge more than Rs 5.', FALSE, 'No such rule exists. Postal and courier services do not reschedule via WhatsApp phishing links.'),
('o0000002-0000-0000-0000-000000000002', 'q0000002-0000-0000-0000-000000000002', 'To lower suspicion and capture UPI PIN / card details on a spoofed payment gateway.', TRUE, 'Correct! The Rs 5 is bait. The fake page records your UPI PIN or card credentials, initiating unauthorized transfers for thousands of rupees.'),
('o0000002-0000-0000-0000-000000000003', 'q0000002-0000-0000-0000-000000000002', 'India Post only uses .gov.in domains, never .com commercial domains.', TRUE, 'Correct! Genuine government and postal services in India operate strictly on the .gov.in domain hierarchy.'),
('o0000002-0000-0000-0000-000000000004', 'q0000002-0000-0000-0000-000000000002', 'The link starts with https so it is automatically safe.', FALSE, 'HTTPS only encrypts connection traffic. Scammers obtain free SSL certificates easily; HTTPS does NOT mean a website is legitimate.');
