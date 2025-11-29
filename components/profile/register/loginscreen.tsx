import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

const LoginScreen = () => {
    const [isPasswordVisible, setPasswordVisible] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-[#F2F2F2]">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>

                {/* ÜST GÖRSEL ALANI */}
                <View className="items-center justify-center py-10">
                    <View className="w-32 h-32 bg-gray-800 rounded-3xl items-center justify-center mb-4 rotate-3">
                        <Ionicons name="finger-print-outline" size={60} color="white" />
                    </View>
                </View>

                {/* BEYAZ KART ALANI */}
                <View className="bg-white flex-1 rounded-t-[40px] px-8 pt-10 shadow-lg">

                    <Text className="text-2xl font-bold text-center text-black mb-6">
                        Login to Your Account
                    </Text>

                    {/* SOSYAL MEDYA */}
                    <View className="flex-row justify-center space-x-6 mb-6">
                        <SocialIcon name="facebook" />
                        <SocialIcon name="twitter" />
                        <SocialIcon name="google" />
                    </View>

                    <Text className="text-center text-gray-400 text-xs mb-6">
                        or use your email account
                    </Text>

                    {/* INPUTLAR */}
                    <AuthInput icon="person-outline" placeholder="Username" />

                    {/* Şifre Inputu */}
                    <View className="flex-row border border-gray-300 rounded-2xl px-4 h-14 items-center mb-4 bg-gray-50">
                        <TextInput
                            className="flex-1 text-black"
                            placeholder="Password"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry={!isPasswordVisible}
                        />
                        <TouchableOpacity onPress={() => setPasswordVisible(!isPasswordVisible)}>
                            <Ionicons name={isPasswordVisible ? "eye-off-outline" : "eye-outline"} size={20} color="gray" />
                        </TouchableOpacity>
                    </View>

                    {/* Remember Me & Forgot Password */}
                    <View className="flex-row justify-between items-center mb-8">
                        <TouchableOpacity
                            className="flex-row items-center"
                            onPress={() => setRememberMe(!rememberMe)}
                        >
                            {/* Toggle Switch Görünümü */}
                            <View className={`w-10 h-6 rounded-full mr-2 justify-center px-1 ${rememberMe ? 'bg-black' : 'bg-gray-300'}`}>
                                <View className={`w-4 h-4 bg-white rounded-full ${rememberMe ? 'self-end' : 'self-start'}`} />
                            </View>
                            <Text className="text-gray-500 text-xs">Remember me</Text>
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <Text className="text-blue-600 text-xs font-bold">Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* LOGIN BUTONU */}
                    <TouchableOpacity className="bg-black h-14 rounded-2xl justify-center items-center shadow-md mb-6">
                        <Text className="text-white text-lg font-bold tracking-widest">LOGIN</Text>
                    </TouchableOpacity>

                    {/* REGISTER LINKI */}
                    <View className="flex-row justify-center mb-10">
                        <Text className="text-gray-500 text-sm">Don't have an account? </Text>
                        <TouchableOpacity>
                            <Text className="text-blue-600 text-sm font-bold">Register here</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

// --- YARDIMCI BİLEŞENLER ---
const AuthInput = ({ icon, placeholder, ...props }: any) => (
    <View className="flex-row border border-gray-300 rounded-2xl px-4 h-14 items-center mb-4 bg-gray-50">
        <TextInput
            className="flex-1 text-black"
            placeholder={placeholder}
            placeholderTextColor="#9CA3AF"
            {...props}
        />
        <Ionicons name={icon} size={20} color="gray" />
    </View>
);

const SocialIcon = ({ name }: { name: string }) => (
    <TouchableOpacity className="w-12 h-12 bg-white border border-gray-200 rounded-full justify-center items-center shadow-sm">
        <FontAwesome5 name={name} size={20} color="black" />
    </TouchableOpacity>
);

export default LoginScreen;