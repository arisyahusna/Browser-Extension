import { SocialPost, FactCheckRequest } from './social';

export interface DetectedArticleInfo {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  summary: string;
  bodyText: string;
  sourceUrl: string;
}

/** 'en' = English, 'ms' = Bahasa Melayu. */
export type AppLanguage = 'en' | 'ms';

export type ClaimVerdict = 'supported' | 'false' | 'misleading' | 'unverified';
export type OverallAssessment = 'supported' | 'false' | 'misleading' | 'mixed' | 'unverified';
export type PanelDisplayMode = 'expanded' | 'minimized' | 'closed';
export type AnalysisStep = 'extracting' | 'identifying' | 'reviewing' | 'complete';

export type PanelActiveView =
  | 'results'
  | 'request_form'
  | 'request_confirmation'
  | 'request_detail';

export interface ClaimAnalysis {
  id: string;
  claimNumber: number;
  paragraphId?: string; // For articles
  postId?: string; // For social posts (claims are located in the post caption)
  statement: string;
  exactArticleText: string;
  verdict: ClaimVerdict;
  verdictLabel: string;
  explanation: string;
  evidence: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export interface VerificationResult {
  contentId: string;
  contentType: 'article' | 'social-post';
  headline: string;
  platformName: string;
  sourceWebsite: string;
  authorName: string;
  publishedAt: string;
  verifiedAt: string;
  overallAssessment: OverallAssessment;
  overallLabel: string;
  assessmentExplanation: string;
  summary: string;
  captionText?: string;
  claims: ClaimAnalysis[];
  demoNotice: string;
}

export interface VerificationHistoryRecord {
  id: string;
  contentId: string;
  contentType: 'article' | 'social-post';
  headline: string;
  platformName: string;
  sourceUrl: string;
  verifiedAt: string;
  overallAssessment: OverallAssessment;
  overallLabel: string;
  summary: string;
  claimsCount: number;
  result: VerificationResult;
}

/**
 * Admin side (Sebenarnya.my dashboard): 'case_submitted' when a user submits a report.
 * User side (extension popup bell): 'request_review' and 'request_completed'
 * when the admin moves the user's report forward.
 */
export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  relatedRequestId: string;
  referenceNumber: string;
  timestamp: string;
  isRead: boolean;
  type: 'case_submitted' | 'request_review' | 'request_completed' | 'system';
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isConnected: boolean;
  connectedAt?: string;
}

export interface NotificationPreferences {
  browserNotifications: boolean;
  emailNotifications: boolean;
}

export interface AifaContextType {
  // Auth & Connection
  userProfile: UserProfile;
  isConnectingAccount: boolean;
  connectAccount: () => void;
  disconnectAccount: () => void;
  isSignInModalOpen: boolean;
  setSignInModalOpen: (open: boolean) => void;

  // Sign-in shared by the extension popup and the dashboard (both show a sign-in screen until signed in)
  isSignedIn: boolean;
  isSigningIn: boolean;
  signIn: (email: string, remember: boolean, options?: { openOnboarding?: boolean }) => void;

  // Extension enablement
  isExtensionEnabled: boolean;
  toggleExtension: () => void;

  // Interface language (toggle only; translations come later)
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  
  // Onboarding
  isOnboardingCompleted: boolean;
  isOnboardingOpen: boolean;
  openOnboarding: () => void;
  closeOnboarding: () => void;
  completeOnboarding: () => void;
  
  // Detection targets
  detectedArticle: DetectedArticleInfo | null;
  detectedSocialPost: SocialPost | null;
  activeHoveredPostId: string | null;
  setActiveHoveredPostId: (postId: string | null) => void;
  
  isArticleHovered: boolean;
  setIsArticleHovered: (hovered: boolean) => void;
  isButtonHovered: boolean;
  setIsButtonHovered: (hovered: boolean) => void;
  isHighlighted: boolean;
  
  // Triggers
  triggerVerification: (socialPost?: SocialPost) => void;
  resetVerification: () => void;
  
  // Panel state & navigation
  panelMode: PanelDisplayMode;
  openPanel: () => void;
  minimizePanel: () => void;
  restorePanel: () => void;
  closePanel: () => void;
  
  panelView: PanelActiveView;
  setPanelView: (view: PanelActiveView) => void;
  
  // Simulated analysis pipeline
  isAnalyzing: boolean;
  analysisStep: AnalysisStep;
  analysisProgress: number;
  
  // Results & Claims
  verificationResult: VerificationResult | null;
  activeClaimId: string | null;
  setActiveClaimId: (claimId: string | null) => void;
  expandedClaimIds: string[];
  toggleClaimExpanded: (claimId: string) => void;
  
  // Synchronized locating
  locateClaimInArticle: (claimId: string) => void;
  locateClaimInSocialPost: (claimId: string) => void;
  
  // Request Fact-Check Workflow (Stage 4)
  activeFactCheckClaim: ClaimAnalysis | null;
  openFactCheckForm: (claim: ClaimAnalysis) => void;
  submitFactCheckRequest: (notes: string, includeSupporting: boolean) => void;
  isSubmittingRequest: boolean;
  currentRequest: FactCheckRequest | null;
  submittedRequests: FactCheckRequest[];
  viewRequestDetail: (req: FactCheckRequest) => void;
  returnToResults: () => void;
  
  // Stage 5 Capabilities:
  // History Store
  verificationHistory: VerificationHistoryRecord[];
  deleteHistoryRecord: (id: string) => void;
  clearHistory: () => void;
  
  // Demo Controls for Request Lifecycle (Presenter mode)
  advanceRequestStatus: (requestId: string, newStatus: 'Under Review' | 'Completed') => void;
  clearDemoRequests: () => void;
  resetAllDemoData: () => void;
  
  // Admin notifications (dashboard): incoming cases
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // User notifications (extension popup): progress updates on the user's own reports
  userNotifications: NotificationItem[];
  unreadUserNotificationCount: number;
  markUserNotificationAsRead: (id: string) => void;
  markAllUserNotificationsAsRead: () => void;
  
  // Email Preview
  emailPreviewRequest: FactCheckRequest | null;
  openEmailPreview: (req: FactCheckRequest) => void;
  closeEmailPreview: () => void;
  
  // Notification Preferences & Settings
  notificationPreferences: NotificationPreferences;
  updateNotificationPreferences: (prefs: Partial<NotificationPreferences>) => void;
  isSettingsModalOpen: boolean;
  setSettingsModalOpen: (open: boolean) => void;
}
