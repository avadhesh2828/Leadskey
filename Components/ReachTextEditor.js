import React from "react";
import { Text, Platform, KeyboardAvoidingView, SafeAreaView, ScrollView } from "react-native";
import {actions, RichEditor, RichToolbar} from "react-native-pell-rich-editor";

const ReachTextEditor = () => {
	const richText = React.useRef();
	return (
        <SafeAreaView>
            <RichToolbar
                editor={richText}
                actions={[ actions.setBold, actions.setItalic, actions.setUnderline,actions.insertBulletsList,
                    actions.insertOrderedList, actions.heading1,actions.undo , actions.redo, ]}
                iconMap={{ [actions.heading1]: ({tintColor}) => (<Text style={[{color: tintColor}]}>H1</Text>), }}
            />
            <ScrollView>
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}	style={{ flex: 1 ,borderRadius:30,borderWidth:1,height:200,padding:20 }}>
                    {/* <Text>Description:</Text> */}
                    <RichEditor
                        ref={richText}
                        onChange={ descriptionText => {
                            console.log("descriptionText:", descriptionText);
                        }}
                    />
                </KeyboardAvoidingView>
            </ScrollView>

            
        </SafeAreaView>
    );
};

export default ReachTextEditor;