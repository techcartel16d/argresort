import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../theme/theme';
import { Notifications } from '../screens';
import { screenHeight, screenWidth } from '../constants/Constant';
import { RFValue } from 'react-native-responsive-fontsize';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
const buttonSize = (width - 3 * 20) / 5;

const styles = StyleSheet.create({
  // header css here
  headerboxHome: {
    // backgroundColor: COLORS.black,
    paddingVertical: 10,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextHome: {
    color: COLORS.black,
    fontFamily: 'Dosis-Bold',
    fontSize: 15,
    lineHeight: 20,
    textTransform: 'capitalize',
  },
  headerMobileText: {
    color: COLORS.black,
    fontFamily: 'Dosis-Medium',
    fontSize: 12,
    lineHeight: 14,
    textTransform: 'capitalize',
  },
  headerText: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginVertical: 10,
    textAlign: 'center',
  },
  headerTextcall: {
    color: COLORS.white,
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
  },
  headerText1: {
    color: '#2d68d4',
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    textAlign: 'center',
    borderRadius: 5,
    backgroundColor: COLORS.white,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginVertical: 10,
  },
  HederIcon: {
    tintColor: COLORS.black,
    height: 25,
    width: 25,
  },
  rightIcon: {
    color: COLORS.black,
    fontSize: 20,
  },
  // Home Screen
  HomeScreenTitle: {
    color: COLORS.black,
    fontFamily: 'Dosis-Bold',
    fontSize: 20,
    marginVertical: 0,
    textAlign: 'center',
  },
  headercommonbox: {
    height: screenHeight * 5,
    backgroundColor: COLORS.orange,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: screenWidth * 3
  },
  headercommonAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: screenWidth * 3
  },
  headercommonText: {
    color: COLORS.white,
    fontSize: RFValue(12),
    fontFamily: 'Dosis-Bold',
    textTransform: 'uppercase',
  },
  headercommonIcon: {
    color: COLORS.white,
    fontSize: RFValue(15),
  },
  // All Service
  container: {
    paddingHorizontal: 15,
  },
  heading: {
    fontSize: 16,
    fontFamily: 'WorkSans-Bold',
    marginBottom: 10,
    marginTop: 10,
  },
  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 5,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: COLORS.blue,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 10,
  },
  optionButtonSelected: {
    backgroundColor: COLORS.blue,
  },
  optionText: {
    fontFamily: 'WorkSans-Medium',
    color: COLORS.blue,
    fontSize: 12,
  },
  optionTextSelected: {
    color: '#fff',
  },
  dateButton: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: '#f1f3fc',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: "#d2d2d2"
  },
  ACServiceText: {
    fontSize: 14,
    fontFamily: 'WorkSans-Medium',
    marginBottom: 10,
    marginTop: 10,
  },
  dateText: {
    fontSize: 14,
    color: COLORS.black,
    textAlign: 'left',
    fontFamily: 'WorkSans-Regular',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  modalTitle: {
    fontSize: 18,
    fontFamily: 'WorkSans-Bold',
    textAlign: 'center',
    marginVertical: 10,
    color: COLORS.black,
  },

  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'WorkSans-Regular',
    color: '#555',
    marginBottom: 20,
  },
  homeServiceCheckBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  homeServiceCheckAgree: {
    marginLeft: 5,
    color: COLORS.black,
    fontSize: 14,
    fontFamily: 'WorkSans-Medium',
  },
  homeServiceCheckTerms: {
    marginLeft: 5,
    textDecorationLine: 'underline',
    color: COLORS.blue,
    fontFamily: 'WorkSans-Medium',
  },
  homeServiceDropdown: {
    height: 50,
    backgroundColor: '#f1f3fc',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  homeServiceDropdownText: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 14,
    color: COLORS.black,
  },
  // Profile Page
  profileContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 75, // Makes the image circular
    borderWidth: 3,
    borderColor: '#007bff',
    marginVertical: 5,
  },
  nameText: {
    fontSize: 18,
    fontFamily: 'WorkSans-SemiBold',
  },
  profileSectionBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 10,
    paddingVertical: 12,
    paddingHorizontal: 5,
    borderBottomColor: COLORS.lightwhite,
    borderBottomWidth: 1,
  },
  profileSectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileLeftIcon: {
    fontSize: 18,
    color: COLORS.black,
  },
  profileLeftTitle: {
    fontSize: 12,
    fontFamily: 'WorkSans-SemiBold',
    paddingLeft: 5,
  },
  // Service Booking Page
  myBookingPage: {
    padding: 10,
    backgroundColor: COLORS.bgdark,
    margin: 10,
  },
  myBookingText: {
    fontSize: 16,
    color: COLORS.onboardbg,
    fontFamily: 'WorkSans-SemiBold',
    marginBottom: 10,
  },
  myBookingBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  myBookingLeft: {
    fontSize: 12,
    color: COLORS.black,
    fontFamily: 'WorkSans-SemiBold',
  },
  myBookingRight: {
    fontSize: 12,
    color: COLORS.black,
    fontFamily: 'WorkSans-SemiBold',
  },
  myBookingBrder: {
    height: 1,
    backgroundColor: COLORS.lightwhite,
  },
  // Notifications
  NotificationsBox: {
    backgroundColor: '#fff',
    padding: 10,
    marginHorizontal: 10,
    marginTop: 10,
  },
  NotificationsTitle: {
    fontSize: 14,
    color: COLORS.black,
    fontFamily: 'WorkSans-SemiBold',
    marginBottom: 2,
    color: '#1a1a1a',
  },
  Notificationsdescription: {
    fontSize: 12,
    color: '#555',
    color: COLORS.black,
    fontFamily: 'WorkSans-Medium',
  },
  // Privacy Policy
  privacyContainer: {
    padding: 10,
    paddingBottom: 20,
  },
  privacyCard: {
    backgroundColor: '#fff',
  },
  privacyTitle: {
    fontSize: 24,
    fontFamily: 'WorkSans-SemiBold',
    marginBottom: 5,
    color: COLORS.primary || '#000',
  },
  PrivacySectionTitle: {
    fontSize: 16,
    fontFamily: 'WorkSans-SemiBold',
    marginTop: 10,
    marginBottom: 4,
    color: '#333',
  },
  privacyText: {
    fontSize: 13,
    color: '#555',
    fontFamily: 'WorkSans-Medium',
    lineHeight: 22,
  },
  // Terms Conditions
  termsContainer: {
    padding: 10,
    paddingBottom: 20,
  },
  termsCard: {
    backgroundColor: '#fff',
  },
  termsTitle: {
    fontSize: 24,
    fontFamily: 'WorkSans-SemiBold',
    marginBottom: 5,
    color: COLORS.primary || '#000',
  },
  termsSectionTitle: {
    fontSize: 16,
    fontFamily: 'WorkSans-SemiBold',
    marginTop: 10,
    marginBottom: 4,
    color: '#333',
  },
  termsText: {
    fontSize: 13,
    color: '#555',
    fontFamily: 'WorkSans-Medium',
    lineHeight: 22,
  },
  // Refund Policy
  refundContainer: {
    padding: 10,
    paddingBottom: 20,
  },
  refundCard: {
    backgroundColor: '#fff',
  },
  refundTitle: {
    fontSize: 24,
    fontFamily: 'WorkSans-SemiBold',
    marginBottom: 5,
    color: COLORS.primary || '#000',
  },
  refundSectionTitle: {
    fontSize: 16,
    fontFamily: 'WorkSans-SemiBold',
    marginTop: 10,
    marginBottom: 4,
    color: '#333',
  },
  refundText: {
    fontSize: 13,
    color: '#555',
    fontFamily: 'WorkSans-Medium',
    lineHeight: 22,
  },
  // Pool Booking
  // Pool Booking
  poolBookingBox: {
    marginHorizontal: 10,
    marginTop: 10,
  },
  poolBG: {
    height: 120,
    borderRadius: 10, // or any value you like
    overflow: 'hidden', // VERY IMPORTANT to apply borderRadius to ImageBackground
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject, // covers the whole image
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // black with opacity
    justifyContent: 'center',
    alignItems: 'center',
  },
  poolBookingText: {
    fontSize: 20,
    color: COLORS.white, // or COLORS.whatsappcolor,
    fontFamily: 'WorkSans-Medium',
  },
  poolBookingButton: {
    backgroundColor: '#FFFFFF',
    padding: 5,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  poolBookingButtonText: {
    color: '#000', // or your preferred text color
    fontSize: 18,
  },
  // more
  morePage: {
    marginHorizontal: 10,
    marginTop: 10,
  },
  moreProfile: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  moreProfileLeft: {
    alignItems: 'flex-start',
    borderWidth: 0.5,
    borderRadius: screenWidth * 10
  },
  moreProfileImage: {
    height: screenWidth * 20,
    width: screenWidth * 20,
    resizeMode: 'contain',
    borderRadius: screenWidth * 10,
  },
  moreProfileRight: {
    paddingLeft: 10,
  },
  moreProfileName: {
    fontSize: 18,

    fontFamily: 'WorkSans-Medium',
    color: COLORS.bgred,
  },
  moreProfilePhone: {
    fontSize: 12,

    marginTop: 2,
    fontFamily: 'WorkSans-Medium',
    color: COLORS.bgred,
  },
  // moreProfileEmail:{
  //   fontSize: 12,
  //
  //   fontFamily: FM.openmed,
  //   color: COLORS.bgred,
  // },
  moreEditProfile: {
    fontSize: 13,
    fontFamily: 'WorkSans-Medium',
    color:'blue',
    textDecorationLine:'underline',
    marginTop:screenHeight
  },
  moreProfileAsset: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: COLORS.orange,
    borderRadius:screenWidth * 3
  },
  moreProfileSection: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
  },
  moreOrderIcon: {
    fontSize: 25,
    color: COLORS.black,
  },
  moreJsonIcon: {
    height: 50,
    width: 50,
    borderRadius: 50,
  },
  moreOrderHeading: {
    fontSize: 13,
    fontFamily: 'WorkSans-Medium',
    color: COLORS.black,
    textTransform: 'capitalize',
  },
  moreMenuBox: {
    backgroundColor: COLORS.onboardbg,
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  moreMenuHeading: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: 'WorkSans-Medium',
    color: COLORS.black2,
  },
  moreMenuList: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.onboardbg,
    marginBottom: 1,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  moreMenuListLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moreMenuText: {
    fontSize: RFValue(10),
    fontFamily: 'WorkSans-Medium',
    color: COLORS.bgdark,
    textTransform: 'capitalize',
  },
  moreMenuListLeftIcon: {
    color: COLORS.blue,
    fontSize: 22,
    marginRight: 5,
  },
  moreMenuListRightIcon: {
    color: COLORS.paycolor,
    fontSize: RFValue(15),
    marginRight: 5,
  },
  morePageBorder: {
    height: 1,
    backgroundColor: COLORS.onboardbgdark,
  },
  moredesignedheading: {
    fontSize: RFValue(10),
    lineHeight: 21,
    fontFamily: 'WorkSans-Medium',
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 10,
  },
  gradient: {
    flex: 1,
    position: 'relative',
  },
  // pool booking
  poolBookingCheckBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  poolBookingCheckAgree: {
    marginLeft: 5,
    color: COLORS.black,
    fontSize: 14,
    fontFamily: 'WorkSans-Medium',
  },
  poolBookingCheckTerms: {
    marginLeft: 5,
    textDecorationLine: 'underline',
    color: COLORS.blue,
    fontFamily: 'WorkSans-Medium',
  },
  poolBookingDropdown: {
    height: 50,
    backgroundColor: '#f1f3fc',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderWidth: 0.5,
    borderColor: "#d2d2d2"
  },
  poolBookingDropdownText: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 14,
    color: COLORS.black,
  },
  // Referral
  WPDHeader: {
    marginHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  WPDMainIcon: {
    color: COLORS.white,
    fontSize: 22,
  },
  formHeader: {
    marginTop: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  ReferralHeading: {
    fontSize: 22,
    lineHeight: 32,
    fontFamily: 'Dosis-Bold',
    color: COLORS.white,
    marginHorizontal: 15,
    marginBottom: 0,
    textAlign: 'center',
    marginTop: 0,
  },
  refferalTotalBox: {},
  ReferralTotalText: {
    fontSize: 28,
    fontFamily: 'WorkSans-Bold',
    color: COLORS.white,
    marginHorizontal: 15,
    textAlign: 'center',
  },
  ReferralTotalDesc: {
    fontSize: 12,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.white,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  refferalTopBanner: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  referralBannerImage: {
    height: 100,
    width: 200,
    resizeMode: 'cover',
  },
  ReferralTopMessage: {
    fontSize: 13,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.onboardbg,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  referralBottom: {
    // position: 'absolute',
    // bottom: 10,
    // left: 10,
    // right: 10,
    backgroundColor: '#fff', // Changed to a solid color for visibility
    padding: 20,
    borderRadius: 5,
    margin: 10,
  },
  referralWorkBox: {
    backgroundColor: COLORS.instacolor,
    alignSelf: 'center',
    // position: 'absolute',
    // top: -25,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 10,
  },
  ReferralWorkText: {
    fontSize: 13,
    fontFamily: 'WorkSans-Bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  referralImage: {
    height: 50,
    width: 50,
  },
  referBtmSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  referBtmLeft: {
    width: width * 0.12,
  },
  referBtmRight: {
    flexDirection: 'column',
    width: width * 0.72,
    paddingLeft: 10,
  },
  referBtmRightHeading: {
    fontSize: 13,

    fontFamily: 'WorkSans-Regular',
    color: COLORS.bgred,
    textTransform: 'capitalize',
  },
  referBtmRightContent: {
    fontSize: 11,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.black,
  },
  referralBorder: {
    height: 1,
    backgroundColor: COLORS.onboardbgdark,
    marginVertical: 15,
  },
  referralLinkMain: {},
  referralLinkMainHeading: {
    fontSize: 13,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.bgred,
    textTransform: 'capitalize',
  },
  referralLinkBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray,
    marginTop: 10,
    height: 40,
  },
  referralLinkBoxLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  referralLinkIcon: {
    color: COLORS.blue,
    fontSize: 22,
    marginRight: 5,
  },
  referralLinkText: {
    fontSize: 13,
    lineHeight: 32,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.bgred,
    textTransform: 'uppercase',
  },
  referralLinkBoxRight: {
    backgroundColor: COLORS.blue,
    paddingHorizontal: 15,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  referralCopyLinkText: {
    fontSize: 13,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.white,
    textTransform: 'capitalize',
  },
  referredListBtn: {
    backgroundColor: COLORS.bgdark,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 5,
    textAlign: 'center',
    fontSize: 14,
    color: COLORS.onboardbg,
    fontFamily: 'WorkSans-Regular',
    marginTop: 20,
  },
  // referral list
  MDBox: {
    marginBottom: 10,
    backgroundColor: COLORS.onboardbg,
    borderRadius: 5,
    padding: 15,
    borderColor: COLORS.gray,
    borderWidth: 1,
  },
  ReferralListHeading: {
    fontSize: 22,
    fontFamily: 'Dosis-Medium',
    color: COLORS.white,
  },
  Mdetailsheader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  RLFirst: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  RLFirstLeft: {
    flexDirection: 'column',
  },
  MDVector: {
    height: 40,
    width: 40,
    borderRadius: 50,
    marginRight: 10,
  },
  MDheaderText: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 13,
    color: COLORS.black,
  },
  MDheaderEmail: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 11,
    color: COLORS.black,
  },
  MDheaderEarning: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 13,
    color: COLORS.green,
    paddingRight: 10,
  },
  MDcontent: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 11,
    color: COLORS.white,
  },
  MDIcon: {
    fontSize: 18,
    color: COLORS.orange,
  },
  memberDetailsBox: {
    backgroundColor: COLORS.white,
    marginTop: 10,
    padding: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
  },
  RLBtmBox: {
    flexDirection: 'column',
    width: '30%',
    alignItems: 'center',
    backgroundColor: COLORS.borderclr,
    paddingVertical: 10,
    borderRadius: 10,
  },

  memberDetailsRightText: {
    fontFamily: 'WorkSans-Regular',
    fontSize: 16,
    color: COLORS.darkgreen,
  },
  // bottom sheet
  bottomSheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bottomSheetContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  counterLabel: {
    fontSize: 16,
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    fontSize: 24,
    paddingHorizontal: 12,
    color: COLORS.primary,
  },
  counterValue: {
    fontSize: 18,
    marginHorizontal: 10,
  },
  // Resort Booking
  resortContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resortComingSoonText: {
    fontSize: 24,
    fontFamily: 'WorkSans-Regular',
    color: COLORS.primary,
  },
  // View Pool Booking
  viewPoolContainer: {
    flex: 1,
  },
  viewPBSection: {
    padding: 10,
  },
  viewPBHeading: {
    fontFamily: 'Dosis-Bold',
    fontSize: 16,
    color: COLORS.red,
  },
  viewPBDetailBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewPBDHead: {
    fontFamily: 'Dosis-Bold',
    fontSize: 14,
    color: COLORS.black,
  },
  viewPBDTitle: {
    fontFamily: 'WorkSans-Medium',
    fontSize: 12,
    color: COLORS.black,
  },
  viewPBDBorder: {
    height: 1,
    backgroundColor: COLORS.graycg,
    marginVertical: 15,
  },
  viewPBDDesc: {
    fontFamily: 'WorkSans-Medium',
    fontSize: 12,
    color: COLORS.black,
    marginTop: 5,
  },
  // social media
  socialMediaContainer: {
    flexGrow: 1,
    paddingVertical: 10,
  },
  socialMediaBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 10,
    marginVertical: 8,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  socialMediaIcon: {
    fontSize: 25,
  },
  socialMediaText: {
    fontFamily: 'WorkSans-Bold',
    fontSize: 20,
    marginHorizontal: 10,
    textTransform: 'uppercase',
  },
  SMOne: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 5,
  },
  SMThree: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 5,
  },
});

export { styles };
