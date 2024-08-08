## To build and publish to Code Push

##### app center login :-

appcenter login

```
./scripts/code-push.sh <platform> <environment> <version> <rolloutPercentage>
```

| Arugment           | Values                       | Default |
| ------------------ | ---------------------------- | ------- |
| platform           | android, ios                 | -       |
| environment        | Staging, Production          | -       |
| Version            | Any valid decimal number     | -       |
| Rollout Percentage | integer number between 1-100 | -       |

#### Examples:

**_For Android & Staging release_**

```
./scripts/code-push.sh android Production 1.48 20
```

**_For iOS & Production release_**

```
./scripts/code-push.sh ios Production 1.32 20
```
