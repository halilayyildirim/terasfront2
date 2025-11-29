import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import QRScannerModal from './QRScannerModal';

interface EventCardProps {
  isPast?: boolean;
}

const EventCard = ({ isPast }: EventCardProps) => {
  // Renk Ayarları
  const cardBgColor = isPast ? 'bg-[#D4D4D4]' : 'bg-white';

  // (Past durumunda buton olmayacağı için buttonBgColor'a aslında gerek kalmadı ama dursun)
  const buttonBgColor = 'bg-[#757272]';

  const textOpacity = isPast ? 'opacity-60' : 'opacity-100';

  const [isQRModalVisible, setQRModalVisible] = useState(false);

  const handleQRScanSuccess = (data: string) => {
    console.log('QR Kod Verisi:', data);
  };

  return (
    <View className="mb-8">
      {/* 1. KISIM: BİLGİ KARTI */}
      <View className={`${cardBgColor} rounded-3xl p-4 flex-row mb-3 shadow-sm`}>

        {/* Sol: Resim Alanı */}
        <View className={`w-24 h-24 bg-gray-400 rounded-2xl mr-4 ${textOpacity}`} />

        {/* Sağ: Bilgiler */}
        <View className={`flex-1 justify-center ${textOpacity}`}>

          {/* Konum */}
          <View className="flex-row items-start mb-3">
            <Ionicons name="location-outline" size={20} color="black" style={{ marginTop: 2 }} />
            <Text className="ml-2 text-xs text-black leading-4 flex-1">
              Lorem ipsum dolor sit amet consectetur.
            </Text>
          </View>

          {/* Saatler */}
          <View className="flex-row space-x-4">
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={16} color="black" />
              <Text className="ml-1 text-xs font-medium">Text</Text>
            </View>
            <View className="flex-row items-center ml-3">
              <Ionicons name="time-outline" size={16} color="black" />
              <Text className="ml-1 text-xs font-medium">Text</Text>
            </View>
          </View>

        </View>
      </View>

      {/* 2. KISIM: BAŞLIK VE BUTON */}
      <View className={`flex-row justify-between items-center px-1 ${textOpacity}`}>

        <View>
          <Text className="text-xl font-bold text-black">CS GoatJam</Text>
          <Text className="text-xs text-black font-medium">Community Name</Text>
        </View>

        {/* DÜZENLEME BURADA YAPILDI */}
        {/* Sadece etkinlik geçmiş DEĞİLSE (!isPast) butonu göster */}
        {!isPast && (
          <TouchableOpacity
            className={`${buttonBgColor} h-12 w-28 rounded-xl justify-center items-center shadow-sm`}
            onPress={() => setQRModalVisible(true)}
          >
            <MaterialCommunityIcons name="qrcode-scan" size={24} color="white" />
          </TouchableOpacity>
        )}

      </View>

      {/* QR Scanner Modal */}
      <QRScannerModal
        isVisible={isQRModalVisible}
        onClose={() => setQRModalVisible(false)}
        onScanSuccess={handleQRScanSuccess}
      />
    </View>
  );
};

interface MyEventsListProps {
  isPast?: boolean;
}

const MyEventsList = ({ isPast = false }: MyEventsListProps) => {
  return (
    <View className="px-5 mt-4">
      <EventCard isPast={isPast} />
      <EventCard isPast={isPast} />
      {!isPast && <EventCard isPast={isPast} />}
    </View>
  );
};

export default MyEventsList;