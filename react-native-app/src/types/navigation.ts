export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Signup: undefined;
  Jobs: undefined;
  Admissions: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
