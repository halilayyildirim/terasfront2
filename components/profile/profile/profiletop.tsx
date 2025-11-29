import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProfileTop = () => {
    // 1. STATE TANIMLAMALARI
    const [isEditing, setIsEditing] = useState(false); // Düzenleme modu açık mı?
    const [communityName, setCommunityName] = useState('Community'); // İsim verisi
    const [description, setDescription] = useState('Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna.'); // Açıklama verisi

    // Kaydetme Fonksiyonu
    const handleSave = () => {
        setIsEditing(false); // Düzenleme modundan çık
        // Burada ileride veritabanına kaydetme işlemi yapılabilir
        console.log("Kaydedildi:", communityName, description);
    };

    return (
        <View className="px-5 pt-6 bg-[#F2F2F2]">
            {/* Header */}
            <View className="pb-2 flex-row justify-between items-center">
                <View>
                    <Text className="text-3xl font-normal text-black">Profile</Text>
                    <View className="h-[2px] bg-gray-300 w-full mt-2 ml-10" />
                </View>
            </View>

            {/* Profil Kartı */}
            <View className="mt-4">
                <View className="bg-gray-100 rounded-3xl p-5 shadow-sm border border-gray-200">

                    {/* Üst Kısım: Avatar ve Bilgiler */}
                    <View className="flex-row mb-6">
                        <View className="w-24 h-24 bg-gray-300 rounded-full mr-4 shadow-sm" />

                        <View className="flex-1">
                            <View className="flex-row justify-between items-start">
                                <View className="flex-1 mr-2">

                                    {/* --- İSİM ALANI --- */}
                                    {isEditing ? (
                                        <TextInput
                                            value={communityName}
                                            onChangeText={setCommunityName}
                                            className="text-xl font-semibold text-black border-b border-blue-500 pb-1 mb-1"
                                            autoFocus={true} // Açılınca direkt odaklansın
                                        />
                                    ) : (
                                        <Text className="text-xl px-2 font-semibold text-black">{communityName}</Text>
                                    )}

                                    <Text className="text-sm text-black mb-2">Falan Filan</Text>
                                </View>

                                {/* --- AYARLAR İKONU --- */}
                                {/* Eğer düzenleme modundaysak ikonu gizleyebiliriz veya iptal butonu yapabiliriz. 
                                    Şimdilik sadece düzenleme moduna geçiş için kullanıyoruz. */}
                                {!isEditing && (
                                    <TouchableOpacity onPress={() => setIsEditing(true)}>
                                        <Ionicons name="settings-outline" size={22} color="black" />
                                    </TouchableOpacity>
                                )}
                            </View>

                            {/* İstatistikler (Sabit Kısım) */}
                            <View className="flex-row justify-between mt-1">
                                <View className="items-center">
                                    <View className="flex-row items-center">
                                        <Ionicons name="star-outline" size={12} color="black" />
                                        <Text className="text-xs ml-1 font-bold">14.5</Text>
                                    </View>
                                    <View className="bg-gray-300 px-3 py-0.5 rounded-full mt-1">
                                        <Text className="text-[10px] font-medium">text</Text>
                                    </View>
                                </View>
                                {/* Diğer istatistikler (Örnek olduğu için tek bıraktım, seninkileri koru) */}
                            </View>
                        </View>
                    </View>

                    {/* --- AÇIKLAMA ALANI --- */}
                    <View className="mb-4">
                        {isEditing ? (
                            <TextInput
                                value={description}
                                onChangeText={setDescription}
                                multiline={true} // Çok satırlı yazım
                                className="text-gray-800 text-sm leading-5 p-2 bg-white rounded-lg border border-gray-300"
                            />
                        ) : (
                            <Text className="text-gray-800 text-sm leading-5">
                                {description}
                            </Text>
                        )}
                    </View>

                    {/* --- KAYDET BUTONU (Sadece Edit Modunda Görünür) --- */}
                    {isEditing && (
                        <TouchableOpacity
                            onPress={handleSave}
                            className="bg-black py-3 rounded-xl items-center mb-4 shadow-md"
                        >
                            <Text className="text-white font-bold text-sm">Değişiklikleri Kaydet</Text>
                        </TouchableOpacity>
                    )}

                    {/* Sponsor İlanı */}
                    <View className="items-center justify-center mt-2 space-y-2">
                        <Text className="text-black text-lg font-medium tracking-wide uppercase">
                            TEXT DESCRIES SPONSOR
                        </Text>
                        <Text className="text-red-600 text-3xl font-bold tracking-widest">
                            VODAFONE
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ProfileTop;