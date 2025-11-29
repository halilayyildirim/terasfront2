import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Modal bileşenini import et
import UserInfoModal from '@/components/profile/userinfomodal/userinfomodal';

export default function Index() {
    // Modal'ın açık/kapalı durumunu kontrol eden state
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <SafeAreaView className="flex-1 justify-center items-center bg-[#F2F2F2]">

            <Text className="mb-4 text-gray-600">Event Detay Sayfası Gibi Düşün</Text>

            {/* BU BUTONA BASINCA MODAL AÇILACAK */}
            <TouchableOpacity
                className="bg-black py-4 px-8 rounded-xl shadow-lg"
                onPress={() => setModalVisible(true)}
            >
                <Text className="text-white font-bold text-lg">Başvuru Yap</Text>
            </TouchableOpacity>


            {/* --- MODAL BİLEŞENİ --- */}
            {/* Sayfanın herhangi bir yerine koyabilirsin, visible prop'u ile kontrol edilir */}
            <UserInfoModal
                isVisible={modalVisible}
                onClose={() => setModalVisible(false)}
            />

        </SafeAreaView>
    );
}