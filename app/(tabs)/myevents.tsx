import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import MyEventsTop from '@/components/profile/myevents/myeventstop';
import MyEventsList from '@/components/profile/myevents/myeventslist';
import QRScannerModal from '@/components/profile/myevents/QRScannerModal';
export default function MyEventsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-[#F2F2F2]" edges={['top', 'left', 'right']}>
            <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>


                <MyEventsTop />



                <MyEventsList />


                <View className="px-5 mt-2 mb-2">
                    <Text className="text-2xl font-normal text-black tracking-tight">
                        Geçmiş Etkinlikler
                    </Text>

                    <View className="h-[1px] bg-gray-300 w-full mt-2 opacity-50" />
                </View>



                <MyEventsList isPast={true} />

            </ScrollView>
        </SafeAreaView>
    );
}