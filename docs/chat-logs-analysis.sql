-- Run one query at a time in the authenticated Cloudflare D1 dashboard.
-- These queries can expose visitor messages: keep results private.

-- Conversations and questions by day (UTC).
SELECT substr(created_at, 1, 10) AS day,
       COUNT(*) AS questions,
       COUNT(DISTINCT conversation_id) AS conversations
FROM chat_turns
GROUP BY day
ORDER BY day DESC;

-- Recent conversations, longest first.
SELECT conversation_id, MIN(created_at) AS started_at,
       MAX(created_at) AS last_message_at, COUNT(*) AS turns
FROM chat_turns
GROUP BY conversation_id
ORDER BY last_message_at DESC
LIMIT 100;

-- Read one conversation. Replace the placeholder with its actual ID.
SELECT created_at, question, answer
FROM chat_turns
WHERE conversation_id = 'REPLACE_WITH_CONVERSATION_ID'
ORDER BY created_at, id;

-- Frequently repeated questions (case-insensitive, exact text).
SELECT lower(trim(question)) AS question, COUNT(*) AS times_asked
FROM chat_turns
GROUP BY lower(trim(question))
ORDER BY times_asked DESC
LIMIT 30;

-- Search questions for a word or project name. Change the search term.
SELECT created_at, conversation_id, question, answer
FROM chat_turns
WHERE question LIKE '%hackathon%'
ORDER BY created_at DESC
LIMIT 100;

-- Questions with no completed answer, useful when investigating failures.
SELECT created_at, conversation_id, question
FROM chat_turns
WHERE answer = ''
ORDER BY created_at DESC
LIMIT 100;
