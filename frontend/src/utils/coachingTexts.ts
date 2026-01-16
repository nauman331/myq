/**
 * Golf Coaching Text Library
 * Hardcoded texts for the AI coach avatar to speak
 */

export const CoachingTexts = {
  // Welcome messages
  welcome: "Welcome to MyQ Golf Academy. I'm your AI golf coach, here to help you improve your game. What would you like to work on today?",
  
  welcomeBack: "Welcome back! It's great to see you again. Let's continue improving your game.",

  // Full swing coaching
  fullSwing: {
    intro: "Let's work on your full swing. Tell me, are you having issues with contact, direction, or ball flight?",
    slice: "I notice you're dealing with a slice. Let's fix that over-the-top move and get you hitting it straighter.",
    hook: "A hook usually means the path is too inside and the face is closed. Let's work on that.",
    general: "Show me your best full swing when you're ready.",
  },

  // Short game coaching
  shortGame: {
    chipping: "Chipping is all about contact and control. What part of your chipping needs work - contact, distance, or consistency?",
    pitching: "Great choice. Pitching is key to scoring. What distance are we working on today? Twenty to eighty metres.",
    bunker: "Bunker play can be intimidating, but it's simpler than you think. Are you leaving it in the bunker or flying it too far?",
  },

  // Putting coaching
  putting: {
    intro: "Putting is where scores are made. What feels off - start line or pace?",
    startLine: "Let's get your start line dialed in. Set up a five foot straight putt.",
    pace: "Distance control comes from matching your stroke length to the distance. Let's work on that.",
  },

  // Ready prompts
  ready: {
    standard: "Okay, get into position and tell me when you're ready.",
    recording: "I'm ready to watch. Tell me when to start recording.",
    takingNote: "I'm paying attention. Let me know when you're ready to hit.",
  },

  // Feedback templates
  feedback: {
    good: "That's looking better! I can see improvement in your technique.",
    needsWork: "I see what we need to work on. Let me explain what I noticed.",
    tryAgain: "Let's try that again with this adjustment in mind.",
  },

  // Rules explanations
  rules: {
    strokePlay: "In stroke play, every shot counts toward your total score. The player with the fewest total strokes wins.",
    matchPlay: "In match play, you compete hole by hole against an opponent. Winning a hole gives you that hole, regardless of strokes.",
    stableford: "In Stableford, you earn points on each hole based on your score. A par earns two points, a birdie earns three.",
    etiquette: "Good etiquette keeps the game enjoyable for everyone. Be quiet when others are hitting and repair your pitch marks.",
  },

  // Encouragement
  encouragement: {
    positive: "Excellent! You're making real progress.",
    keepGoing: "That's it! Keep that feeling going.",
    persist: "Golf is challenging, but you're on the right track. Stay with it.",
  },

  // Session management
  session: {
    end: "Great session today! Keep practicing what we worked on.",
    pause: "Let's take a quick break. I'll be here when you're ready to continue.",
    nextSteps: "For your next session, focus on what we covered today. Consistency is key.",
  },

  // Error/technical
  technical: {
    connectionIssue: "I'm having trouble with my connection. Let's try restarting the session.",
    tryAgain: "Something went wrong. Let's try that again.",
    needsPermission: "I need camera and microphone access to help you properly.",
  },
};

/**
 * Helper function to get random variation of similar messages
 */
export const getRandomVariation = (variations: string[]): string => {
  return variations[Math.floor(Math.random() * variations.length)];
};

/**
 * Helper to construct personalized messages
 */
export const personalizeMessage = (
  template: string,
  data: { name?: string; skill?: string; [key: string]: any }
): string => {
  let message = template;
  
  if (data.name) {
    message = message.replace('{name}', data.name);
  }
  
  if (data.skill) {
    message = message.replace('{skill}', data.skill);
  }
  
  // Add any other dynamic replacements here
  Object.keys(data).forEach(key => {
    if (key !== 'name' && key !== 'skill') {
      message = message.replace(`{${key}}`, data[key]);
    }
  });
  
  return message;
};

/**
 * Get appropriate message based on user skill level
 */
export const getMessageForSkillLevel = (
  beginner: string,
  intermediate: string,
  advanced: string,
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced'
): string => {
  switch (userSkillLevel) {
    case 'beginner':
      return beginner;
    case 'intermediate':
      return intermediate;
    case 'advanced':
      return advanced;
    default:
      return intermediate;
  }
};

export default CoachingTexts;
