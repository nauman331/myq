import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import initialscreenimage from "../../assets/logo.png"

const InitialScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <View className='flex-1 items-center justify-center bg-gray-100 rounded-3xl p-2'>
            <Image source={initialscreenimage} className="w-64 h-64 object-contain rounded-full" />
            <Text className='font-bold text-xl mt-16'>LEARN GOLF BY OUR AI INSTRUCTOR</Text>
            <Text className='text-slate-500 text-center mt-4 mx-5'>Just Play! AI will handle all the mistakes you make while playing golf.</Text>
            <TouchableOpacity
                onPress={() => navigation.navigate('SignIn')}
                className='bg-blue-950 px-6 py-3 w-full rounded-full mt-20 mb-4'>
                <Text className='text-white font-semibold text-center'>Get Started</Text>
            </TouchableOpacity>
            <TouchableOpacity className='bg-gray-200 px-6 py-3 w-full rounded-full'>
                <Text className='text-black font-semibold text-center'>Learn More</Text>
            </TouchableOpacity>
        </View>
    )
}

export default InitialScreen