import { View, Text, TouchableOpacity, TextInput, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { ArrowLeft, Mail, Lock, Eye, User, Phone } from 'lucide-react-native'
import LogoImage from "../../assets/logo.png"
import { useSubmit } from '../../apiHooks/useSubmit'
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

const SignUp: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { mutateAsync, isPending } = useSubmit({
        endpoint: 'register',
    });

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    }

    const Register = async () => {
        try {
            await mutateAsync(formData);
            Toast.show({
                type: ALERT_TYPE.SUCCESS,
                title: 'Success',
                textBody: 'OTP sent to your email. Please verify.',
            });
            navigation.navigate('VerifyOTP', { email: formData.email });
        } catch (error: any) {
            Toast.show({
                type: ALERT_TYPE.DANGER,
                title: 'Error',
                textBody: error.message || 'Registration failed',
            });
        }
    }

    return (
        <View className='bg-gray-200 rounded-2xl p-2 flex-1'>
           <TouchableOpacity className='bg-white h-12 w-12 rounded-full items-center justify-center' onPress={() => navigation.goBack()}>
                <ArrowLeft />
            </TouchableOpacity>
            <View className='flex-col items-center justify-center'>
                        <Image className='h-20 w-20 rounded-full' source={LogoImage} alt='MYQ Logo' />
                        <Text className="text-blue-950 font-bold">Sign Up to MYQ</Text>
                    </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="mt-5 bg-white p-4 rounded-2xl">
                    <View className="mt-3">
                        <Text className="font-semibold">Username</Text>
                        <View className="flex-row items-center justify-center mt-2 bg-white px-3 h-14 rounded-lg border border-gray-300">
                            <User />
                            <TextInput
                                value={formData.username}
                                onChangeText={(text) => handleInputChange('username', text)}
                                placeholder="Enter your username"
                                placeholderTextColor="#9ca3af"
                                className="flex-1 h-full px-2 py-1 font-bold text-emerald-500"
                            />
                        </View>
                    </View>

                    <View className="mt-3">
                        <Text className="font-semibold">Email</Text>
                        <View className="flex-row items-center justify-center mt-2 bg-white px-3 h-14 rounded-lg border border-gray-300">
                            <Mail />
                            <TextInput
                                value={formData.email}
                                onChangeText={(text) => handleInputChange('email', text)}
                                placeholder="Enter your email"
                                placeholderTextColor="#9ca3af"
                                className="flex-1 h-full px-2 py-1 font-bold text-blue-950"
                                keyboardType="email-address"
                            />
                        </View>
                    </View>

                    <View className="mt-3">
                        <Text className="font-semibold">Phone</Text>
                        <View className="flex-row items-center justify-center mt-2 bg-white px-3 h-14 rounded-lg border border-gray-300">
                            <Phone />
                            <TextInput
                                value={formData.phone}
                                onChangeText={(text) => handleInputChange('phone', text)}
                                placeholder="Enter your phone number"
                                placeholderTextColor="#9ca3af"
                                className="flex-1 h-full px-2 py-1 font-bold text-blue-950"
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>

                    <View className="mt-3">
                        <Text className="font-semibold">Password</Text>
                        <View className="flex-row items-center justify-center mt-2 bg-white px-3 h-14 rounded-lg border border-gray-300">
                            <Lock />
                            <TextInput
                                value={formData.password}
                                onChangeText={(text) => handleInputChange('password', text)}
                                placeholder="Enter your Password"
                                placeholderTextColor="#9ca3af"
                                className="flex-1 h-full px-2 py-1 font-bold text-blue-950"
                                secureTextEntry
                            />
                            <Eye />
                        </View>
                    </View>

                    <TouchableOpacity onPress={Register} disabled={isPending} className={`mt-6 rounded-full h-12 items-center justify-center ${isPending ? 'bg-blue-900' : 'bg-blue-950'}`}>
                        <Text className="text-white font-bold text-lg">{isPending ? 'Signing Up...' : 'Sign Up'}</Text>
                    </TouchableOpacity>

                    <View className="flex-row items-center my-5">
                        <View className="flex-1 h-[1px] bg-gray-400" />
                        <Text className="text-gray-400 font-semibold mx-3">OR</Text>
                        <View className="flex-1 h-[1px] bg-gray-400" />
                    </View>
                </View>
                <View className="flex-row justify-center mt-5 ml-5 mb-5">
                    <Text className="text-gray-600 font-semibold">Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
                        <Text className="text-blue-950 font-bold">Log In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default SignUp