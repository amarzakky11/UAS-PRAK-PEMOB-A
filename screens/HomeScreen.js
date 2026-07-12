import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>🛍 KampusMarket</Text>
        <Text style={styles.sub}>Marketplace Mahasiswa</Text>
      </View>

      <Image
        source={{
          uri: 'https://picsum.photos/900/300',
        }}
        style={styles.banner}
      />

      <Text style={styles.section}>Kategori</Text>

      <View style={styles.categoryContainer}>
        <View style={styles.category}>
          <Text style={styles.icon}>📚</Text>
          <Text>Buku</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.icon}>💻</Text>
          <Text>Laptop</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.icon}>🎧</Text>
          <Text>Elektronik</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.icon}>👕</Text>
          <Text>Fashion</Text>
        </View>
      </View>

      <Text style={styles.section}>Produk Terbaru</Text>

      {[1,2,3,4,5,6].map((item)=>(
        <View key={item} style={styles.card}>

          <Image
            source={{
              uri:`https://pixabay.com/id/images/download/pexels-apple-1282241_1920.jpg${item}`
            }}
            style={styles.productImage}
          />

          <View style={{flex:1}}>
            <Text style={styles.product}>
              Produk Kampus {item}
            </Text>

            <Text style={styles.price}>
              Rp {item}.250.000
            </Text>

            <Text style={styles.desc}>
              Barang berkualitas untuk kebutuhan mahasiswa.
            </Text>

          </View>

        </View>
      ))}

      <View style={{height:30}} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#009da2'
},

header:{
paddingTop:50,
paddingHorizontal:20,
paddingBottom:20,
},

logo:{
fontSize:32,
fontWeight:'bold',
color:'white',
},

sub:{
color:'white',
marginTop:5,
},

banner:{
width:'92%',
height:180,
alignSelf:'center',
borderRadius:15,
marginBottom:20,
},

section:{
fontSize:22,
fontWeight:'bold',
color:'white',
marginHorizontal:20,
marginBottom:15,
},

categoryContainer:{
flexDirection:'row',
justifyContent:'space-around',
marginBottom:25,
},

category:{
backgroundColor:'white',
width:75,
height:75,
borderRadius:15,
justifyContent:'center',
alignItems:'center',
},

icon:{
fontSize:30,
},

card:{
backgroundColor:'white',
marginHorizontal:20,
marginBottom:15,
padding:15,
borderRadius:15,
flexDirection:'row',
},

productImage:{
width:90,
height:90,
borderRadius:10,
marginRight:15,
},

product:{
fontWeight:'bold',
fontSize:18,
},

price:{
color:'#00bab1',
fontWeight:'bold',
marginVertical:5,
},

desc:{
color:'gray',
}

});