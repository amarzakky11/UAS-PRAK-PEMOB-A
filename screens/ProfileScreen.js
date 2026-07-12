import React from 'react';
import {
  View,
  Text,
 Image,
  StyleSheet,
} from 'react-native';

export default function ProfileScreen(){

return(

<View style={styles.container}>

<Image
source={{
uri:'https://i.pravatar.cc/200'
}}
style={styles.photo}
/>

<View style={styles.card}>

<Text style={styles.name}>M Amar Zakky</Text>

<Text style={styles.info}>
📧 bgzy@gmail.com
</Text>

<Text style={styles.info}>
🏫 Kampus : Universitas Islam Riau
</Text>

<Text style={styles.info}>
❤️ Wishlist : 3 Produk
</Text>

<Text style={styles.info}>
🛒 Pesanan : 8
</Text>

<Text style={styles.info}>
⭐ Member Gold
</Text>

</View>

</View>

)

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:'#009da2',
alignItems:'center',
paddingTop:40,
},

photo:{
width:140,
height:140,
borderRadius:70,
marginBottom:20,
borderWidth:4,
borderColor:'white',
},

card:{
backgroundColor:'white',
width:'90%',
padding:20,
borderRadius:20,
},

name:{
fontSize:24,
fontWeight:'bold',
textAlign:'center',
marginBottom:20,
},

info:{
fontSize:18,
marginBottom:15,
}

});