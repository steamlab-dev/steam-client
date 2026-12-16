/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { CStorePageFilter } from "./contenthubs";
import type {
  EDLCHighlightReason,
  ESteamDeckCompatibilityCategory,
  ESteamDeckCompatibilityResultDisplayType,
  ESteamOSCompatibilityCategory,
  ESteamOSCompatibilityResultDisplayType,
} from "./enums";
import type { EContentDescriptorID, EInteractiveElement } from "./enums_productinfo";
import type {
  EAgencyRating,
  ERatingAgency,
  ERatingDescriptorImage,
} from "./steammessages_appratings_types";
import type { CSeasonPass } from "./steammessages_seasonpass_types";
import type { SteamAward } from "./steammessages_steamawards_types";

export const EStoreItemType = {
  k_EStoreItemType_App: 0,
  k_EStoreItemType_Package: 1,
  k_EStoreItemType_Bundle: 2,
  k_EStoreItemType_Mtx: 3,
  k_EStoreItemType_Tag: 4,
  k_EStoreItemType_Creator: 5,
  k_EStoreItemType_HubCategory: 6,
  k_EStoreItemType_SalePage: 7,
} as const;

export type EStoreItemType = (typeof EStoreItemType)[keyof typeof EStoreItemType];

export const EStoreAppType = {
  k_EStoreAppType_Game: 0,
  k_EStoreAppType_Demo: 1,
  k_EStoreAppType_Mod: 2,
  k_EStoreAppType_Movie: 3,
  k_EStoreAppType_DLC: 4,
  k_EStoreAppType_Guide: 5,
  k_EStoreAppType_Software: 6,
  k_EStoreAppType_Video: 7,
  k_EStoreAppType_Series: 8,
  k_EStoreAppType_Episode: 9,
  k_EStoreAppType_Hardware: 10,
  k_EStoreAppType_Music: 11,
  k_EStoreAppType_Beta: 12,
  k_EStoreAppType_Tool: 13,
  k_EStoreAppType_Advertising: 14,
} as const;

export type EStoreAppType = (typeof EStoreAppType)[keyof typeof EStoreAppType];

export const EUserReviewScore = {
  k_EUserReviewScore_None: 0,
  k_EUserReviewScore_OverwhelminglyNegative: 1,
  k_EUserReviewScore_VeryNegative: 2,
  k_EUserReviewScore_Negative: 3,
  k_EUserReviewScore_MostlyNegative: 4,
  k_EUserReviewScore_Mixed: 5,
  k_EUserReviewScore_MostlyPositive: 6,
  k_EUserReviewScore_Positive: 7,
  k_EUserReviewScore_VeryPositive: 8,
  k_EUserReviewScore_OverwhelminglyPositive: 9,
} as const;

export type EUserReviewScore = (typeof EUserReviewScore)[keyof typeof EUserReviewScore];

export const EScreenshotCategory = {
  k_EScreenshotCategory_Invalid: 0,
  k_EScreenshotCategory_Gameplay: 1,
  k_EScreenshotCategory_GameMenu: 2,
  k_EScreenshotCategory_Cinematic: 3,
  k_EScreenshotCategory_ConceptArt: 4,
} as const;

export type EScreenshotCategory = (typeof EScreenshotCategory)[keyof typeof EScreenshotCategory];

export const ETrailerCategory = {
  k_ETrailerCategory_Invalid: 0,
  k_ETrailerCategory_Gameplay: 1,
  k_ETrailerCategory_Teaser: 2,
  k_ETrailerCategory_Cinematic: 3,
  k_ETrailerCategory_Update: 4,
  k_ETrailerCategory_Accolades: 5,
  k_ETrailerCategory_Interview: 6,
} as const;

export type ETrailerCategory = (typeof ETrailerCategory)[keyof typeof ETrailerCategory];

export const EStoreBrowseFilterFailure = {
  k_EStoreBrowseFilterFailure_None: 0,
  k_EStoreBrowseFilterFailure_Redundant: 10,
  k_EStoreBrowseFilterFailure_NotPreferred: 20,
  k_EStoreBrowseFilterFailure_NotInterested: 30,
  k_EStoreBrowseFilterFailure_UnwantedContent: 40,
  k_EStoreBrowseFilterFailure_Unavailable: 50,
} as const;

export type EStoreBrowseFilterFailure =
  (typeof EStoreBrowseFilterFailure)[keyof typeof EStoreBrowseFilterFailure];

export const EStoreLinkType = {
  k_EStoreLinkType_None: 0,
  k_EStoreLinkType_YouTube: 1,
  k_EStoreLinkType_Facebook: 2,
  k_EStoreLinkType_Twitter: 3,
  k_EStoreLinkType_Twitch: 4,
  k_EStoreLinkType_Discord: 5,
  k_EStoreLinkType_QQ: 6,
  k_EStoreLinkType_VK: 7,
  k_EStoreLinkType_Bilibili: 8,
  k_EStoreLinkType_Weibo: 9,
  k_EStoreLinkType_Reddit: 10,
  k_EStoreLinkType_Instagram: 11,
  k_EStoreLinkType_Tumblr: 12,
  k_EStoreLinkType_Tieba: 13,
  k_EStoreLinkType_Tiktok: 14,
  k_EStoreLinkType_Telegram: 15,
  k_EStoreLinkType_LinkedIn: 16,
  k_EStoreLinkType_WeChat: 17,
  k_EStoreLinkType_QQLink: 18,
  k_EStoreLinkType_Douyin: 19,
  k_EStoreLinkType_Bluesky: 20,
  k_EStoreLinkType_Mastodon: 21,
  k_EStoreLinkType_Threads: 22,
  k_EStoreLinkType_QQChannel: 23,
  k_EStoreLinkType_RedNote: 24,
  k_EStoreLinkType_MAX: 25,
} as const;

export type EStoreLinkType = (typeof EStoreLinkType)[keyof typeof EStoreLinkType];

export const EStoreAppDocumentType = {
  k_EStoreAppDocumentType_None: 0,
  k_EStoreAppDocumentType_Manual: 1,
  k_EStoreAppDocumentType_QuickRef: 2,
  k_EStoreAppDocumentType_Map: 3,
  k_EStoreAppDocumentType_GettingStarted: 4,
  k_EStoreAppDocumentType_ReadMe: 5,
  k_EStoreAppDocumentType_TechTree: 6,
  k_EStoreAppDocumentType_Keybindings: 7,
  k_EStoreAppDocumentType_Warranty: 8,
  k_EStoreAppDocumentType_MAX: 9,
} as const;

export type EStoreAppDocumentType =
  (typeof EStoreAppDocumentType)[keyof typeof EStoreAppDocumentType];

export const EStoreCategoryType = {
  k_EStoreCategoryType_Category: 0,
  k_EStoreCategoryType_SupportedPlayers: 1,
  k_EStoreCategoryType_Feature: 2,
  k_EStoreCategoryType_ControllerSupport: 3,
  k_EStoreCategoryType_CloudGaming: 4,
  k_EStoreCategoryType_MAX: 5,
} as const;

export type EStoreCategoryType = (typeof EStoreCategoryType)[keyof typeof EStoreCategoryType];

export interface StoreItemID {
  appid?: number;
  packageid?: number;
  bundleid?: number;
  tagid?: number;
  creatorid?: number;
  hubcategoryid?: number;
  salepagegid?: bigint;
}

export interface StoreBrowseContext {
  language?: string;
  elanguage?: number;
  country_code?: string;
}

export interface StoreBrowseItemDataRequest {
  include_assets?: boolean;
  include_release?: boolean;
  include_platforms?: boolean;
  include_all_purchase_options?: boolean;
  include_screenshots?: boolean;
  include_trailers?: boolean;
  include_ratings?: boolean;
  include_tag_count?: number;
  include_reviews?: boolean;
  include_basic_info?: boolean;
  include_supported_languages?: boolean;
  include_full_description?: boolean;
  include_included_items?: boolean;
  included_item_data_request?: StoreBrowseItemDataRequest;
  include_assets_without_overrides?: boolean;
  apply_user_filters?: boolean;
  include_links?: boolean;
  include_extra_details?: boolean;
  include_best_purchase_option?: boolean;
  include_optin_registration_tags?: boolean;
}

export interface CStoreBrowse_GetItems_Request {
  ids?: StoreItemID[];
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface StoreItem {
  item_type?: EStoreItemType;
  id?: number;
  gid?: bigint;
  success?: number;
  visible?: boolean;
  unvailable_for_country_restriction?: boolean;
  name?: string;
  store_url_path?: string;
  store_url_slug?: string;
  appid?: number;
  type?: EStoreAppType;
  included_types?: EStoreAppType[];
  included_appids?: number[];
  is_free?: boolean;
  is_early_access?: boolean;
  related_items?: StoreItem.RelatedItems;
  included_items?: StoreItem.IncludedItems;
  content_descriptorids?: EContentDescriptorID[];
  tagids?: number[];
  categories?: StoreItem.Categories;
  reviews?: StoreItem.Reviews;
  basic_info?: StoreItem.BasicInfo;
  tags?: StoreItem.Tag[];
  assets?: StoreItem.Assets;
  release?: StoreItem.ReleaseInfo;
  platforms?: StoreItem.Platforms;
  game_rating?: StoreGameRating;
  is_coming_soon?: boolean;
  best_purchase_option?: StoreItem.PurchaseOption;
  purchase_options?: StoreItem.PurchaseOption[];
  self_purchase_option?: StoreItem.PurchaseOption;
  screenshots?: StoreItem.Screenshots;
  trailers?: StoreItem.Trailers;
  supported_languages?: StoreItem.SupportedLanguage[];
  store_url_path_override?: string;
  free_weekend?: StoreItem.FreeWeekend;
  unlisted?: boolean;
  game_count?: number;
  internal_name?: string;
  full_description_bbcode?: string;
  is_free_temporarily?: boolean;
  assets_without_overrides?: StoreItem.Assets;
  user_filter_failure?: StoreBrowseFilterFailure;
  links?: StoreItem.Link[];
  purchase_description_bbcode?: string;
  package_groups?: StoreItem.PackageGroup[];
  extra_details?: StoreItem.ExtraDetails;
  optin_registration_tags?: StoreItem.OptInRegistrationTags[];
  purchase_notes?: StoreItem.PurchaseNote[];
}

export namespace StoreItem {
  export interface Demo {
    appid?: number;
    label?: string;
    show_above_purchase?: boolean;
  }

  export interface Playtest {
    appid?: number;
    is_open?: boolean;
  }

  export interface RelatedF2P {
    appid?: number;
    header_text?: string;
    description_text?: string;
  }

  export interface RelatedItems {
    parent_appid?: number;
    demo_appid?: number[];
    standalone_demo_appid?: number[];
    demos?: StoreItem.Demo[];
    standalone_demos?: StoreItem.Demo[];
    playtests?: StoreItem.Playtest[];
    related_f2p?: StoreItem.RelatedF2P;
    dlc_parent_appids?: number[];
  }

  export interface IncludedItems {
    included_apps?: StoreItem[];
    included_packages?: StoreItem[];
    included_bundles?: StoreItem[];
    included_creators?: StoreItem[];
  }

  export interface Categories {
    supported_player_categoryids?: number[];
    feature_categoryids?: number[];
    controller_categoryids?: number[];
  }

  export interface Reviews {
    counts_all_purchases?: boolean;
  }

  export namespace Reviews {
    export interface StoreReviewSummary {
      review_count?: number;
      percent_positive?: number;
      review_score?: EUserReviewScore;
      review_score_label?: string;
    }
  }
  export interface BasicInfo {
    short_description?: string;
    capsule_headline?: string;
    featured_creator_home_clan_account_ids?: number[];
    first_franchise_clan_account_id?: number;
  }

  export namespace BasicInfo {
    export interface CreatorHomeLink {
      name?: string;
      creator_clan_account_id?: number;
    }
  }
  export interface Tag {
    tagid?: number;
    weight?: number;
  }

  export interface Assets {
    asset_url_format?: string;
    main_capsule?: string;
    main_capsule_2x?: string;
    small_capsule?: string;
    small_capsule_2x?: string;
    header?: string;
    header_2x?: string;
    package_header?: string;
    page_background?: string;
    hero_capsule?: string;
    hero_capsule_2x?: string;
    library_capsule?: string;
    library_capsule_2x?: string;
    library_hero?: string;
    library_hero_2x?: string;
    community_icon?: string;
    clan_avatar?: string;
    page_background_path?: string;
    raw_page_background?: string;
    edition_comparison?: string;
    last_modified?: number;
    creator_home_background?: string;
  }

  export interface ReleaseInfo {
    steam_release_date?: number;
    original_release_date?: number;
    original_steam_release_date?: number;
    release_from_early_access_date?: number;
    release_from_early_access_style?: number;
    is_coming_soon?: boolean;
    is_preload?: boolean;
    custom_release_date_message?: string;
    is_abridged_release_date?: boolean;
    coming_soon_display?: string;
    is_early_access?: boolean;
    mac_release_date?: number;
    linux_release_date?: number;
    limited_launch_active?: boolean;
    advance_access_date?: number;
  }

  export interface Platforms {
    windows?: boolean;
    mac?: boolean;
    steamos_linux?: boolean;
    steam_deck_compat_category?: ESteamDeckCompatibilityCategory;
    steam_os_compat_category?: ESteamOSCompatibilityCategory;
    steam_frame_compat_category?: ESteamDeckCompatibilityCategory;
    steam_machine_compat_category?: ESteamDeckCompatibilityCategory;
  }

  export namespace Platforms {
    export interface VRSupport {
      vrhmd?: boolean;
      vrhmd_only?: boolean;
      show_optional_vr_mode_notice?: boolean;
      htc_vive?: boolean;
      oculus_rift?: boolean;
      windows_mr?: boolean;
      valve_index?: boolean;
    }
  }
  export interface PurchaseOption {
    packageid?: number;
    bundleid?: number;
    purchase_option_name?: string;
    final_price_in_cents?: bigint;
    original_price_in_cents?: bigint;
    formatted_final_price?: string;
    formatted_original_price?: string;
    discount_pct?: number;
    bundle_discount_pct?: number;
    is_free_to_keep?: boolean;
    price_before_bundle_discount?: bigint;
    formatted_price_before_bundle_discount?: string;
    user_can_purchase_as_gift?: boolean;
    is_commercial_license?: boolean;
    should_suppress_discount_pct?: boolean;
    hide_discount_pct_for_compliance?: boolean;
    included_game_count?: number;
    lowest_recent_price_in_cents?: bigint;
    requires_shipping?: boolean;
    free_to_keep_ends?: number;
    must_purchase_as_set?: boolean;
    package_group?: string;
    is_edition?: boolean;
    free_to_keep_base_package?: number;
    price_cannot_be_displayed_as_discount?: boolean;
    price_to_base_discount_on?: bigint;
    free_with_master_sub_appid?: number;
    formatted_lowest_recent_price?: string;
    is_free_license?: boolean;
    combined_discount_pct?: number;
  }

  export namespace PurchaseOption {
    export interface Discount {
      discount_amount?: bigint;
      discount_description?: string;
      discount_end_date?: number;
      master_sub_appid?: number;
    }

    export interface RecurrenceInfo {
      packageid?: number;
      billing_agreement_type?: number;
      renewal_time_unit?: number;
      renewal_time_period?: number;
      renewal_price_in_cents?: bigint;
      formatted_renewal_price?: string;
    }
  }
  export type Screenshots = Record<string, never>;

  export namespace Screenshots {
    export interface Screenshot {
      filename?: string;
      ordinal?: number;
      alt_text?: string;
      category?: EScreenshotCategory;
    }
  }
  export type Trailers = Record<string, never>;

  export namespace Trailers {
    export interface VideoSource {
      filename?: string;
      type?: string;
    }

    export interface AdaptiveTrailer {
      cdn_path?: string;
      encoding?: string;
    }

    export interface Trailer {
      trailer_name?: string;
      trailer_url_format?: string;
      trailer_category?: ETrailerCategory;
      captions_manifest?: string;
      screenshot_medium?: string;
      screenshot_full?: string;
      trailer_base_id?: number;
      all_ages?: boolean;
      screenshot_small?: string;
      trailer_id?: number;
    }
  }
  export interface SupportedLanguage {
    elanguage?: number;
    eadditionallanguage?: number;
    supported?: boolean;
    full_audio?: boolean;
    subtitles?: boolean;
  }

  export interface FreeWeekend {
    start_time?: number;
    end_time?: number;
    text?: string;
    appid?: number;
  }

  export interface Link {
    link_type?: EStoreLinkType;
    url?: string;
    text?: string;
  }

  export interface PackageGroup {
    name?: string;
    heading?: string;
    dropdown_title?: string;
    dropdown_description_bbcode?: string;
  }

  export namespace PackageGroup {
    export const EPackageGroupDisplayType = {
      k_EPackageGroupDisplayType_Default: 0,
      k_EPackageGroupDisplayType_Dropdown: 1,
    } as const;

    export type EPackageGroupDisplayType =
      (typeof EPackageGroupDisplayType)[keyof typeof EPackageGroupDisplayType];
  }
  export interface ExtraDetails {
    steam_award?: SteamAward[];
    vetted?: boolean;
    no_mouse_keyboard_support?: boolean;
    controller_wizard_complete?: boolean;
    drm_third_party_type?: string;
    drm_activation_limit?: string;
    user_account_third_party?: string;
    user_account_third_party_link_to_steam?: boolean;
    refund_checks_ea_playtime?: boolean;
    legal_notice_bbcode?: string;
    interactive_elements?: EInteractiveElement[];
    content_survey_notes?: string;
    content_survey_ai_notes?: string;
    partner_awards_bbcode?: string;
    season_pass?: CSeasonPass;
    item_store_eligible?: boolean;
    points_shop_eligible?: boolean;
    running_time_minutes?: number;
    has_community_hub?: boolean;
    item_store_show_featured?: boolean;
  }

  export namespace ExtraDetails {
    export interface Anticheat {
      kernel_mode?: boolean;
      uninstall_completely?: boolean;
      boot_protection?: boolean;
      boot_protection_name?: string;
      name?: string;
      name_loc?: string;
    }

    export interface Eula {
      name?: string;
      url?: string;
    }

    export interface AIGeneratedContentService {
      name?: string;
      url?: string;
    }

    export interface PageSection {
      label?: string;
      content_bbcode?: string;
    }

    export namespace PageSection {
      export const EPageSectionBanner = {
        k_EPageSectionBanner_None: 0,
        k_EPageSectionBanner_Workshop: 1,
        k_EPageSectionBanner_Follow: 2,
        k_EPageSectionBanner_MachineController: 3,
      } as const;

      export type EPageSectionBanner = (typeof EPageSectionBanner)[keyof typeof EPageSectionBanner];
    }
    export interface PressReview {
      quote?: string;
      score?: string;
      site?: string;
      url?: string;
    }

    export interface EarlyAccess {
      why_bbcode?: string;
      how_long_bbcode?: string;
      full_version_bbcode?: string;
      current_state_bbcode?: string;
      pricing_bbcode?: string;
      community_bbcode?: string;
      description_bbcode?: string;
    }

    export interface LinksAndInfo {
      website?: string;
      stats_url?: string;
      online_manual_url?: string;
      health_warning_url?: string;
      privacy_policy_url?: string;
      available_documents?: EStoreAppDocumentType[];
      genreids?: number[];
      manufacturers?: string[];
      achievements_visible?: boolean;
      achievement_count?: number;
    }

    export interface Metacritic {
      score?: number;
      url?: string;
      always_show?: boolean;
    }

    export interface CastAndCrew {
      directors?: string[];
      producers?: string[];
      writers?: string[];
      music?: string[];
      actors?: string[];
    }

    export type SystemRequirements = Record<string, never>;

    export namespace SystemRequirements {
      export interface Size {
        amount?: string;
        units?: string;
      }

      export interface Requirements {
        os_version?: string;
        os_version_unsupported?: boolean;
        processor?: string;
        graphics?: string;
        directx?: string;
        broadband?: boolean;
        sound_card?: string;
        vr_support?: string;
        notes?: string;
        legacy_bbcode?: string;
      }

      export interface PlatformRequirements {
        requires_64bit?: boolean;
        requires_apple_silicon?: boolean;
      }

      export const EUnsupportedOSNote = {
        k_EUnsupportedOSNote_None: 0,
        k_EUnsupportedOSNote_Windows: 1,
        k_EUnsupportedOSNote_Mac: 2,
      } as const;

      export type EUnsupportedOSNote = (typeof EUnsupportedOSNote)[keyof typeof EUnsupportedOSNote];

      export const ESysReqPlatform = {
        k_ESysReqPlatform_Unknown: 0,
        k_ESysReqPlatform_Windows: 1,
        k_ESysReqPlatform_Mac: 2,
        k_ESysReqPlatform_Linux: 3,
        k_ESysReqPlatform_Android: 4,
      } as const;

      export type ESysReqPlatform = (typeof ESysReqPlatform)[keyof typeof ESysReqPlatform];
    }
    export interface Episode {
      number?: string;
      hide_details?: boolean;
    }

    export namespace Episode {
      export const EEpisodeType = {
        k_EEpisodeType_Unknown: 0,
        k_EEpisodeType_Episode: 1,
        k_EEpisodeType_Chapter: 2,
        k_EEpisodeType_Bonus: 3,
        k_EEpisodeType_BehindTheScenes: 4,
        k_EEpisodeType_Deleted: 5,
      } as const;

      export type EEpisodeType = (typeof EEpisodeType)[keyof typeof EEpisodeType];
    }
    export interface Season {
      index?: number;
      name?: string;
      episode_appids?: number[];
    }

    export interface EventSpotlight {
      clan_account_id?: number;
      event_gid?: bigint;
      announcement_gid?: bigint;
    }

    export interface MusicAlbum {
      artist?: string;
      composer?: string;
      label?: string;
      other_credits?: string;
    }

    export namespace MusicAlbum {
      export interface Track {
        disc_number?: number;
        track_number?: number;
        name?: string;
        other_name?: string;
        duration_seconds?: number;
      }
    }
    export interface SalePage {
      clan_account_id?: number;
      event_gid?: bigint;
    }

    export interface HardwareCompatibility {
      steam_deck_blog_url?: string;
    }

    export namespace HardwareCompatibility {
      export interface TestResult {
        display_type?: ESteamDeckCompatibilityResultDisplayType;
        loc_token?: string;
      }

      export interface SteamOSTestResult {
        display_type?: ESteamOSCompatibilityResultDisplayType;
        loc_token?: string;
      }
    }
    export interface DLCForPurchase {
      dlc_count?: number;
      packageid?: number;
      formatted_total_price?: string;
    }

    export namespace DLCForPurchase {
      export interface DLC {
        appid?: number;
        packageid?: number;
        content_descriptorids?: EContentDescriptorID[];
        highlight_reason?: EDLCHighlightReason;
      }

      export interface Dependency {
        appid?: number;
        packageid?: number;
        required?: boolean;
      }
    }
    export const EVideoExtrasNote = {
      k_EVideoExtrasNote_Purchase: 0,
      k_EVideoExtrasNote_Rental: 1,
      k_EVideoExtrasNote_PurchaseRental: 2,
      k_EVideoExtrasNote_PurchaseSpecialEdition: 3,
      k_EVideoExtrasNote_PurchaseDeluxeEdition: 4,
    } as const;

    export type EVideoExtrasNote = (typeof EVideoExtrasNote)[keyof typeof EVideoExtrasNote];
  }
  export interface OptInRegistrationTags {
    optin_name?: string;
    values?: string[];
  }

  export interface PurchaseNote {
    highlighted?: boolean;
    text_bbcode?: string;
  }

  export namespace PurchaseNote {
    export const EPurchaseNoteType = {
      k_EPurchaseNoteType_None: 0,
      k_EPurchaseNoteType_Notice: 1,
      k_EPurchaseNoteType_LowViolence: 2,
      k_EPurchaseNoteType_CreditCardRequired: 3,
      k_EPurchaseNoteType_SystemRequirements: 4,
    } as const;

    export type EPurchaseNoteType = (typeof EPurchaseNoteType)[keyof typeof EPurchaseNoteType];
  }
}

export interface StoreGameRating {
  type?: string;
  rating?: string;
  descriptors?: string[];
  interactive_elements?: string;
  agency?: ERatingAgency;
  banned?: boolean;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  survey_interactive_elements?: EInteractiveElement[];
  required_age?: number;
  use_age_gate?: boolean;
  descriptor_images?: ERatingDescriptorImage[];
  content_survey_notes?: string;
  agency_rating?: EAgencyRating;
  image_url?: string;
  image_target?: string;
}

export interface StoreBrowseFilterFailure {
  filter_failure?: EStoreBrowseFilterFailure;
  already_owned?: boolean;
  on_wishlist?: boolean;
  ignored?: boolean;
  ignored_creator?: boolean;
  not_in_users_language?: boolean;
  not_on_users_platform?: boolean;
  demo_for_owned_game?: boolean;
  dlc_for_unowned_game?: boolean;
  nonpreferred_product_early_access?: boolean;
  nonpreferred_product_prepurchase?: boolean;
  nonpreferred_product_software?: boolean;
  nonpreferred_product_vr?: boolean;
  excluded_tagids?: number[];
  excluded_content_descriptorids?: EContentDescriptorID[];
}

export interface CStoreBrowse_GetItems_Response {
  store_items?: StoreItem[];
}

export interface CStoreBrowse_GetStoreCategories_Request {
  language?: string;
  elanguage?: number;
}

export interface CStoreBrowse_GetStoreCategories_Response {
  categories?: CStoreBrowse_GetStoreCategories_Response.Category[];
}

export namespace CStoreBrowse_GetStoreCategories_Response {
  export interface Category {
    categoryid?: number;
    type?: EStoreCategoryType;
    internal_name?: string;
    display_name?: string;
    image_url?: string;
    show_in_search?: boolean;
    computed?: boolean;
    edit_url?: string;
    edit_sort_order?: number;
  }
}

export interface CStoreBrowse_GetContentHubConfig_Request {
  context?: StoreBrowseContext;
  excluded_content_descriptorids?: EContentDescriptorID[];
}

export interface CStoreBrowse_GetContentHubConfig_Response {
  hubconfigs?: CStoreBrowse_GetContentHubConfig_Response.ContentHubConfig[];
}

export namespace CStoreBrowse_GetContentHubConfig_Response {
  export interface ContentHubConfig {
    hubcategoryid?: number;
    type?: string;
    handle?: string;
    display_name?: string;
    url_path?: string;
    replaces_tags?: number[];
    must_have_tags?: number[];
    any_one_of_tags?: number[];
    must_not_have_tags?: number[];
    hub_description?: string;
  }
}

export interface CStoreBrowse_GetPriceStops_Request {
  country_code?: string;
  currency_code?: string;
}

export interface CStoreBrowse_GetPriceStops_Response {
  price_stops?: CStoreBrowse_GetPriceStops_Response.PriceStop[];
  currency_code?: string;
}

export namespace CStoreBrowse_GetPriceStops_Response {
  export interface PriceStop {
    formatted_amount?: string;
    amount_in_cents?: bigint;
  }
}

export interface CStoreBrowse_GetDLCForApps_Request {
  context?: StoreBrowseContext;
  store_page_filter?: CStorePageFilter;
  appids?: StoreItemID[];
  steamid?: bigint;
}

export interface CStoreBrowse_GetDLCForApps_Response {
  dlc_data?: CStoreBrowse_GetDLCForApps_Response.DLCData[];
  playtime?: CStoreBrowse_GetDLCForApps_Response.PlaytimeForApp[];
}

export namespace CStoreBrowse_GetDLCForApps_Response {
  export interface DLCData {
    appid?: number;
    parentappid?: number;
    release_date?: number;
    coming_soon?: boolean;
    price?: bigint;
    discount?: number;
    free?: boolean;
  }

  export interface PlaytimeForApp {
    appid?: number;
    playtime?: number;
    last_played?: number;
  }
}

export interface CStoreBrowse_GetDLCForAppsSolr_Request {
  context?: StoreBrowseContext;
  appids?: number[];
  flavor?: string;
  count?: number;
  store_page_filter?: CStorePageFilter;
}

export interface CStoreBrowse_GetDLCForAppsSolr_Response {
  dlc_lists?: CStoreBrowse_GetDLCForAppsSolr_Response.DLCList[];
}

export namespace CStoreBrowse_GetDLCForAppsSolr_Response {
  export interface DLCList {
    parent_appid?: number;
    dlc_appids?: number[];
  }
}

export interface CStoreBrowse_GetHardwareItems_Request {
  packageid?: number[];
  context?: StoreBrowseContext;
}

export interface CHardwarePackageDetails {
  packageid?: number;
  inventory_available?: boolean;
  high_pending_orders?: boolean;
  account_restricted_from_purchasing?: boolean;
  requires_reservation?: boolean;
  rtime_estimated_notification?: number;
  notificaton_token?: string;
  reservation_state?: number;
  expired?: boolean;
  time_expires?: number;
  time_reserved?: number;
  allow_quantity_purchase?: boolean;
  max_quantity_per_purchase?: number;
  allow_purchase_in_country?: boolean;
  estimated_delivery_soonest_business_days?: number;
  estimated_delivery_latest_business_days?: number;
  not_allowed_to_reserved_because_already_owned?: boolean;
  appid_ownership_not_allowed_to_reserve?: number;
  account_first_date_purchase_requirement?: number;
  position_is_waitlist?: boolean;
  user_waitlist_token?: string;
  queue_in_waitlist?: boolean;
  queue_waitlist_token?: string;
  collection_time_active?: number;
  reservation_not_allowed?: boolean;
  requires_signature?: boolean;
  new_reservations_disabled?: boolean;
}

export interface CStoreBrowse_GetHardwareItems_Response {
  details?: CHardwarePackageDetails[];
}

export abstract class StoreBrowseService {
  abstract GetItems(
    request: CStoreBrowse_GetItems_Request,
  ): Promise<CStoreBrowse_GetItems_Response>;
  abstract GetStoreCategories(
    request: CStoreBrowse_GetStoreCategories_Request,
  ): Promise<CStoreBrowse_GetStoreCategories_Response>;
  abstract GetContentHubConfig(
    request: CStoreBrowse_GetContentHubConfig_Request,
  ): Promise<CStoreBrowse_GetContentHubConfig_Response>;
  abstract GetPriceStops(
    request: CStoreBrowse_GetPriceStops_Request,
  ): Promise<CStoreBrowse_GetPriceStops_Response>;
  abstract GetDLCForApps(
    request: CStoreBrowse_GetDLCForApps_Request,
  ): Promise<CStoreBrowse_GetDLCForApps_Response>;
  abstract GetDLCForAppsSolr(
    request: CStoreBrowse_GetDLCForAppsSolr_Request,
  ): Promise<CStoreBrowse_GetDLCForAppsSolr_Response>;
  abstract GetHardwareItems(
    request: CStoreBrowse_GetHardwareItems_Request,
  ): Promise<CStoreBrowse_GetHardwareItems_Response>;
}
