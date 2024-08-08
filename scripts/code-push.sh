#!/bin/sh
 
PLATFORM="$1"
ENV="$2"
VERSION="$3"
ROLLOUT="$4"

mkdir ./.bundles

if [ "${PLATFORM}" == "android" ] || [ "${PLATFORM}" == "ios" ]
then    
    echo "Initiating the ${PLATFORM} ${VERSION} build for ${ENV} environment"
else
    echo "Invalid arguments recieved. Possible platofrom values are android and ios"
    rm -rf ./.bundles
    exit 0
fi

if [ "${PLATFORM}" == "android" ]
then
    npx react-native bundle --assets-dest ./.bundles --bundle-output ./.bundles/index.android.bundle --dev false --entry-file index.js --platform ${PLATFORM}
    # Need to build twice to avoid missing assests issues
    npx react-native bundle --assets-dest ./.bundles --bundle-output ./.bundles/index.android.bundle --dev false --entry-file index.js --platform ${PLATFORM}
else 
    npx react-native bundle --assets-dest ./.bundles --bundle-output ./.bundles/main.jsbundle --dev false --entry-file index.js --platform ${PLATFORM}
fi

if [ "${ENV}" == "Staging" ] || [ "${ENV}" == "Production" ]
then
    if [ "${PLATFORM}" == "android" ]
    then    
        appcenter codepush release -a varini99-gmail.com/Leadskey -c ./.bundles -t ${VERSION} -d ${ENV} -r ${ROLLOUT}
    fi
    if [ "${PLATFORM}" == "ios" ]
    then
        appcenter codepush release -a varini99-gmail.com/LeadskeyiOS -c ./.bundles -t ${VERSION} -d ${ENV} -r ${ROLLOUT}
    fi
    echo "DONE ✅";
else 
    echo "Invalid arguments recieved. Possible environment values are Staging or Production"
    rm -rf ./.bundles
    exit 0;
fi
rm -rf ./.bundles