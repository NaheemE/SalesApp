import { RootStackParamsList } from '@app/navigations/route';
import { CommonActions, createNavigationContainerRef } from '@react-navigation/native'

export const navigationRef = createNavigationContainerRef<RootStackParamsList>();

export function resetNavigation(name: any, params?: any) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: name }],
            })
        );
    }
}