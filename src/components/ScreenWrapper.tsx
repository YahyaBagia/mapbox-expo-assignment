import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { ReactNode } from 'react';
import { View } from 'react-native';

const ScreenWrapper = ({ children }: { children: ReactNode }) => {
    const tabBarHeight = useBottomTabBarHeight();
    return (
        <View style={{
            flex: 1,
            // paddingBottom: tabBarHeight 
        }}>
            {children}
        </View>
    )
}

export default ScreenWrapper